"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Plus, Loader2, RefreshCw } from "lucide-react";
import initialData from "@/data/links.json";
import { LinkItem, ProfileData, getChannelEmoji } from "@/types/link";
import {
  addLinkToFirestore,
  getLinksFromFirestore,
  subscribeLinksFromFirestore,
  updateLinkInFirestore,
  deleteLinkFromFirestore,
} from "@/lib/firestore/links";

// 재사용 컴포넌트 import
import { TopAppBar } from "@/components/TopAppBar";
import { ProfileCard } from "@/components/ProfileCard";
import { CategoryChips } from "@/components/CategoryChips";
import { LinkCard } from "@/components/LinkCard";
import { AddLinkDialog } from "@/components/AddLinkDialog";
import { DeleteConfirmModal } from "@/components/DeleteConfirmModal";
import { QrModal } from "@/components/QrModal";
import { FloatingCTA } from "@/components/FloatingCTA";
import { ToastFeedback } from "@/components/ToastFeedback";
import { Button } from "@/components/ui/button";
import { linkFormSchema } from "@/lib/validations/link";

/**
 * URL과 카테고리, 제목에 맞는 아이콘 및 이모티콘을 유추하는 헬퍼 함수
 */
function inferLinkMetadata(url: string, title: string, category?: string) {
  let formattedUrl = url.trim();
  if (!/^https?:\/\//i.test(formattedUrl) && !/^mailto:/i.test(formattedUrl)) {
    formattedUrl = "https://" + formattedUrl;
  }

  let defaultIcon = "ArrowUpRight";
  let finalCategory = category || "social";
  const lower = formattedUrl.toLowerCase();
  if (lower.includes("youtube.com") || lower.includes("youtu.be")) {
    defaultIcon = "Youtube";
    if (!category) finalCategory = "social";
  } else if (lower.includes("instagram.com")) {
    defaultIcon = "Instagram";
    if (!category) finalCategory = "social";
  } else if (lower.includes("github.com")) {
    defaultIcon = "Github";
    if (!category) finalCategory = "dev";
  } else if (
    lower.includes("brunch.co.kr") ||
    lower.includes("tistory.com") ||
    lower.includes("blog.naver.com") ||
    lower.includes("medium.com")
  ) {
    defaultIcon = "BookOpen";
    if (!category) finalCategory = "blog";
  } else if (lower.includes("notion.site") || lower.includes("notion.so")) {
    defaultIcon = "FolderGit2";
    if (!category) finalCategory = "portfolio";
  } else if (lower.includes("open.kakao.com") || lower.includes("discord")) {
    defaultIcon = "MessageCircle";
    if (!category) finalCategory = "community";
  } else if (category === "social") defaultIcon = "ArrowUpRight";
  else if (category === "portfolio") defaultIcon = "FolderGit2";
  else if (category === "blog") defaultIcon = "BookOpen";
  else if (category === "dev") defaultIcon = "Github";
  else if (category === "newsletter") defaultIcon = "Mail";
  else if (category === "community") defaultIcon = "MessageCircle";
  else if (category === "contact") defaultIcon = "Coffee";

  const emoji = getChannelEmoji({
    title,
    category: finalCategory,
    url: formattedUrl,
  });

  return { formattedUrl, defaultIcon, finalCategory, emoji };
}

export default function MyLinkProfilePage() {
  const [profile, setProfile] = useState<ProfileData>(initialData.data.profile);
  const [links, setLinks] = useState<LinkItem[]>([]);
  const [isLoadingLinks, setIsLoadingLinks] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [isLoaded, setIsLoaded] = useState(false);

  // 모달 및 토스트 상태
  const [showAddModal, setShowAddModal] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [currentUrl, setCurrentUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 삭제 확인 모달 상태
  const [itemToDelete, setItemToDelete] = useState<LinkItem | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // 로딩/동기화 상태 통합 계산
  const isSyncing = isSubmitting || isRefreshing || isLoadingLinks || isDeleting;

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 2200);
  };

  // 1. 프로필 로드 및 Firestore(users/anonymous/links) 실시간 구독 (createdAt 최신순)
  useEffect(() => {
    try {
      if (typeof window !== "undefined") {
        setCurrentUrl(window.location.href);
      }

      const savedProfile = localStorage.getItem("mylink_profile");
      if (savedProfile) {
        setProfile(JSON.parse(savedProfile));
      } else {
        localStorage.setItem("mylink_profile", JSON.stringify(initialData.data.profile));
      }

      // 로컬스토리지에 캐시된 링크가 있다면 초기 표시용으로 로드
      const savedLinks = localStorage.getItem("mylink_links");
      if (savedLinks) {
        const parsed = JSON.parse(savedLinks);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setLinks(parsed);
        }
      }
    } catch (e) {
      console.error("Failed to load from localStorage", e);
    } finally {
      setIsLoaded(true);
    }

    // Firestore users/anonymous/links 실시간 구독 (createdAt 최신순)
    let isSubscribed = true;
    const unsubscribe = subscribeLinksFromFirestore(
      (firestoreLinks) => {
        if (!isSubscribed) return;
        setLinks(firestoreLinks);
        setIsLoadingLinks(false);
        try {
          localStorage.setItem("mylink_links", JSON.stringify(firestoreLinks));
        } catch (err) {
          console.error("Failed to cache links", err);
        }
      },
      (error) => {
        console.warn("Firestore 실시간 구독 에러, 단발성 조회 시도:", error);
        getLinksFromFirestore()
          .then((firestoreLinks) => {
            if (!isSubscribed) return;
            setLinks(firestoreLinks);
            setIsLoadingLinks(false);
            try {
              localStorage.setItem("mylink_links", JSON.stringify(firestoreLinks));
            } catch (err) {
              console.error(err);
            }
          })
          .catch((fetchErr) => {
            console.error("단발성 Firestore 조회 실패:", fetchErr);
            setIsLoadingLinks(false);
          });
      }
    );

    return () => {
      isSubscribed = false;
      unsubscribe();
    };
  }, []);

  // 2. 링크 변경 시 로컬스토리지에 저장
  const saveLinksToStorage = (updatedLinks: LinkItem[]) => {
    setLinks(updatedLinks);
    try {
      localStorage.setItem("mylink_links", JSON.stringify(updatedLinks));
    } catch (e) {
      console.error("Failed to save links", e);
    }
  };

  // 링크 목록 수동 새로고침 (Firestore 직접 재조회)
  const handleRefresh = async () => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    try {
      const freshLinks = await getLinksFromFirestore();
      setLinks(freshLinks);
      try {
        localStorage.setItem("mylink_links", JSON.stringify(freshLinks));
      } catch (err) {
        console.error(err);
      }
      triggerToast("최신 링크 목록을 불러왔어요");
    } catch (err) {
      console.error("새로고침 실패:", err);
      triggerToast("링크 갱신 중 문제가 발생했어요. 다시 시도해 주세요.");
    } finally {
      setIsRefreshing(false);
    }
  };

  // 링크 추가 핸들러 (Firestore: users/anonymous/links 저장)
  const handleAddLink = async ({
    title,
    subtitle,
    url,
    category,
  }: {
    title: string;
    url: string;
    subtitle?: string;
    category?: string;
  }) => {
    const meta = inferLinkMetadata(url, title, category);

    const newLinkData: Omit<LinkItem, "id"> = {
      title,
      subtitle: subtitle || "바로가기",
      url: meta.formattedUrl,
      category: meta.finalCategory,
      icon: meta.defaultIcon,
      emoji: meta.emoji,
      isPinned: false,
      isActive: true,
      clicks: 0,
      createdAt: new Date().toISOString(),
    };

    setIsSubmitting(true);
    try {
      // 1. Firestore: users/anonymous/links 경로에 추가
      const savedLink = await addLinkToFirestore(newLinkData);

      // 2. React 로컬 상태 및 LocalStorage 즉시 갱신 (createdAt 기준 최신순 정렬)
      setLinks((prev) => {
        const filtered = prev.filter((item) => item.id !== savedLink.id);
        const updated = [savedLink, ...filtered];
        updated.sort(
          (a, b) =>
            new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
        );
        try {
          localStorage.setItem("mylink_links", JSON.stringify(updated));
        } catch (e) {
          console.error(e);
        }
        return updated;
      });

      setShowAddModal(false);
      triggerToast("새 링크가 Firestore에 저장되었어요");
    } catch (err) {
      console.error("Firestore 링크 추가 실패:", err);
      triggerToast("링크 저장 중 오류가 발생했어요. 다시 시도해 주세요.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // 링크 수정 핸들러 (인라인 편집 시 호출 -> Firestore: users/anonymous/links/{id} 갱신)
  const handleUpdateLink = async (
    id: string,
    values: { title: string; url: string }
  ) => {
    // 0. linkFormSchema를 통한 엄격한 서버/부모 레벨 검증
    const validationResult = linkFormSchema.safeParse(values);
    if (!validationResult.success) {
      const firstErrorMessage =
        validationResult.error.issues[0]?.message ||
        "올바른 링크 제목과 웹사이트 주소를 입력해 주세요.";
      triggerToast(firstErrorMessage);
      throw new Error(firstErrorMessage);
    }

    const existing = links.find((l) => l.id === id);
    const meta = inferLinkMetadata(
      validationResult.data.url,
      validationResult.data.title,
      existing?.category
    );

    const updatePayload = {
      title: validationResult.data.title,
      url: meta.formattedUrl,
      category: meta.finalCategory,
      icon: meta.defaultIcon,
      emoji: meta.emoji,
    };

    try {
      // 1. Firestore: users/anonymous/links 경로의 해당 문서 수정
      await updateLinkInFirestore(id, updatePayload);

      // 2. React 로컬 상태 및 LocalStorage 즉시 갱신
      setLinks((prev) => {
        const updated = prev.map((item) =>
          item.id === id ? { ...item, ...updatePayload } : item
        );
        try {
          localStorage.setItem("mylink_links", JSON.stringify(updated));
        } catch (e) {
          console.error(e);
        }
        return updated;
      });

      triggerToast("링크 정보가 수정되었어요");
    } catch (err) {
      console.error("Firestore 링크 수정 실패:", err);
      triggerToast("링크 수정 중 오류가 발생했어요. 다시 시도해 주세요.");
      throw err;
    }
  };

  // 링크 삭제 모달 요청 핸들러
  const handleDeleteRequest = (item: LinkItem) => {
    setItemToDelete(item);
    setShowDeleteModal(true);
  };

  // 링크 삭제 확정 핸들러 (Firestore: users/anonymous/links/{id} 삭제)
  const handleConfirmDelete = async () => {
    if (!itemToDelete) return;

    setIsDeleting(true);
    try {
      // 1. Firestore에서 삭제
      await deleteLinkFromFirestore(itemToDelete.id);

      // 2. React 로컬 상태 및 LocalStorage 즉시 갱신
      setLinks((prev) => {
        const updated = prev.filter((item) => item.id !== itemToDelete.id);
        try {
          localStorage.setItem("mylink_links", JSON.stringify(updated));
        } catch (e) {
          console.error(e);
        }
        return updated;
      });

      setShowDeleteModal(false);
      setItemToDelete(null);
      triggerToast("링크가 삭제되었어요");
    } catch (err) {
      console.error("Firestore 링크 삭제 실패:", err);
      triggerToast("링크 삭제 중 오류가 발생했어요. 다시 시도해 주세요.");
    } finally {
      setIsDeleting(false);
    }
  };

  // 링크 클릭 핸들러 (a 태그 target="_blank"로 자동 열림)
  const handleOpenLink = (url: string) => {
    // 필요 시 클릭 통계 집계 등 확장 가능
  };

  // 프로필 공유 링크 클립보드 복사
  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      triggerToast("프로필 링크가 복사되었어요");
    }
  };

  // 카테고리 필터링 및 createdAt 최신순 정렬 (핀 고정 항목 우선)
  const filteredLinks = useMemo(() => {
    let result = links;
    if (selectedCategory !== "all") {
      result = result.filter((item) => item.category === selectedCategory);
    }
    return [...result].sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
    });
  }, [links, selectedCategory]);

  // 사용 가능한 카테고리 추출
  const availableCategories = useMemo(() => {
    const cats = new Set(links.map((l) => l.category).filter(Boolean));
    return ["all", ...Array.from(cats)] as string[];
  }, [links]);

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#191F28] font-pretendard pb-28">
      {/* 0. 최상단 로딩 진행 바 (링크 로드, 새로고침, 링크 추가/저장 시 표시) */}
      {isSyncing && (
        <div className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-[#E8F3FF] overflow-hidden">
          <div className="h-full bg-[#3182F6] animate-top-loader rounded-full shadow-[0_0_8px_rgba(49,130,246,0.6)]" />
        </div>
      )}

      {/* 1. 상단 앱바 (TDS TopApp Bar 56px) */}
      <TopAppBar
        handle={profile.handle}
        onOpenQr={() => setShowQrModal(true)}
        onCopyLink={handleCopyLink}
      />

      {/* 메인 프로필 및 링크 콘텐츠 (모바일 퍼스트 520px Max) */}
      <main className="max-w-[520px] mx-auto px-5 pt-6 space-y-5">
        {/* 2. 크리에이터 프로필 카드 */}
        <ProfileCard profile={profile} />

        {/* 3. 카테고리 칩 필터 바 */}
        <CategoryChips
          categories={availableCategories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {/* 4. 링크 섹션 헤더 & 동기화 상태 & 링크 추가 버튼 */}
        <div className="flex items-center justify-between px-1 pt-1">
          <div className="flex items-center gap-2">
            <h2 className="text-[16px] font-bold text-[#191F28]">링크 목록</h2>
            <span className="text-[13px] font-bold px-2 py-0.5 rounded-full bg-[#E8F3FF] text-[#3182F6]">
              {filteredLinks.length}개
            </span>
            {isSyncing && (
              <span className="flex items-center gap-1.5 text-[11px] font-semibold text-[#3182F6] bg-[#E8F3FF] px-2.5 py-0.5 rounded-full animate-pulse transition-all">
                <Loader2 className="w-3 h-3 animate-spin text-[#3182F6]" />
                {isSubmitting
                  ? "새 링크 추가 중..."
                  : isRefreshing
                  ? "목록 갱신 중..."
                  : "최신 링크 불러오는 중..."}
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5">
            <Button
              type="button"
              variant="tdsGhost"
              size="icon-sm"
              onClick={handleRefresh}
              disabled={isSyncing}
              aria-label="링크 목록 새로고침"
              title="최신 링크 불러오기"
              className="text-[#6B7684] hover:text-[#191F28] transition-colors disabled:opacity-40"
            >
              <RefreshCw
                className={`w-4 h-4 ${isRefreshing ? "animate-spin text-[#3182F6]" : ""}`}
              />
            </Button>
            <Button
              type="button"
              variant="tdsLightBlue"
              size="s"
              onClick={() => setShowAddModal(true)}
              disabled={isSubmitting}
            >
              <Plus className="w-3.5 h-3.5" />
              링크 추가
            </Button>
          </div>
        </div>

        {/* 5. 링크 카드 목록 (TDS ListRow 패턴) */}
        <div className="space-y-3">
          {/* 이미 캐시된 링크가 있을 때 백그라운드 갱신 중 인디케이터 */}
          {links.length > 0 && (isLoadingLinks || isRefreshing) && (
            <div className="flex items-center justify-center gap-2 py-1.5 px-3 rounded-full bg-[#E8F3FF]/70 text-[#3182F6] text-[12px] font-medium mx-auto w-fit animate-in fade-in duration-200">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>최신 링크 목록을 동기화하고 있어요...</span>
            </div>
          )}

          {isLoadingLinks && links.length === 0 ? (
            /* TDS 스타일 스켈레톤 로딩 */
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="bg-white rounded-[20px] border border-[#E5E8EB] p-4 flex items-center justify-between animate-pulse"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#F2F4F6]" />
                    <div className="space-y-2">
                      <div className="w-32 h-4 bg-[#F2F4F6] rounded-md" />
                      <div className="w-48 h-3 bg-[#F2F4F6] rounded-md" />
                    </div>
                  </div>
                  <div className="w-5 h-5 rounded-full bg-[#F2F4F6]" />
                </div>
              ))}
              <div className="flex items-center justify-center gap-2 py-3 text-[13px] text-[#6B7684]">
                <Loader2 className="w-4 h-4 text-[#3182F6] animate-spin" />
                <span>Firestore에서 최신 링크를 불러오는 중이에요...</span>
              </div>
            </div>
          ) : filteredLinks.length === 0 ? (
            <div className="bg-white rounded-[20px] border border-[#E5E8EB] p-10 text-center space-y-2">
              <p className="text-[15px] font-semibold text-[#191F28]">
                등록된 링크가 없어요
              </p>
              <p className="text-[13px] text-[#8B95A1]">
                상단의 &lsquo;링크 추가&rsquo; 버튼을 눌러 새 채널을 등록해보세요!
              </p>
            </div>
          ) : (
            filteredLinks.map((item) => (
              <LinkCard
                key={item.id}
                item={item}
                onOpen={handleOpenLink}
                onUpdate={handleUpdateLink}
                onDeleteRequest={handleDeleteRequest}
              />
            ))
          )}
        </div>

        {/* 6. 안내 푸터 */}
        <footer className="text-center py-8 text-[13px] text-[#8B95A1] space-y-1.5">
          <p className="font-medium text-[#6B7684]">
            마이링크 (MyLink) — 크리에이터 링크 집약 플랫폼
          </p>
          <p className="text-[12px]">
            토스 디자인 시스템(TDS) 스타일 · Tailwind CSS & shadcn/ui 기반
          </p>
        </footer>
      </main>

      {/* 7. 하단 고정 CTA */}
      <FloatingCTA onCopyLink={handleCopyLink} />

      {/* 8. 새 링크 추가 모달 */}
      <AddLinkDialog
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAddLink={handleAddLink}
        isSubmitting={isSubmitting}
      />

      {/* 9. 삭제 확인 모달 */}
      <DeleteConfirmModal
        isOpen={showDeleteModal}
        linkTitle={itemToDelete?.title || ""}
        onClose={() => {
          if (!isDeleting) {
            setShowDeleteModal(false);
            setItemToDelete(null);
          }
        }}
        onConfirm={handleConfirmDelete}
        isDeleting={isDeleting}
      />

      {/* 10. QR 코드 모달 */}
      <QrModal
        isOpen={showQrModal}
        onClose={() => setShowQrModal(false)}
        shareUrl={currentUrl}
      />

      {/* 11. 토스트 알림 */}
      <ToastFeedback show={showToast} message={toastMessage} />
    </div>
  );
}
