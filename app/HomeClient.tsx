"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Plus, Loader2, RefreshCw, Sparkles, FolderPlus } from "lucide-react";
import { LinkItem, ProfileData, getChannelEmoji } from "@/types/link";
import {
  addLinkToFirestore,
  getLinksFromFirestore,
  subscribeLinksFromFirestore,
  updateLinkInFirestore,
  deleteLinkFromFirestore,
  incrementLinkClickInFirestore,
} from "@/lib/firestore/links";
import { useAuth } from "@/lib/auth/AuthContext";

// 재사용 컴포넌트 import
import { TopAppBar } from "@/components/TopAppBar";
import { ProfileCard } from "@/components/ProfileCard";
import { CategoryChips } from "@/components/CategoryChips";
import { LinkCard } from "@/components/LinkCard";
import { AddLinkDialog } from "@/components/AddLinkDialog";
import { EditProfileDialog } from "@/components/EditProfileDialog";
import { DeleteConfirmModal } from "@/components/DeleteConfirmModal";
import { QrModal } from "@/components/QrModal";
import { FloatingCTA } from "@/components/FloatingCTA";
import { ToastFeedback } from "@/components/ToastFeedback";
import { Button } from "@/components/ui/button";
import { linkFormSchema } from "@/lib/validations/link";
import { LandingView } from "@/components/LandingView";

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
  const { user, userProfile, loading: authLoading } = useAuth();

  const [links, setLinks] = useState<LinkItem[]>([]);
  const [isLoadingLinks, setIsLoadingLinks] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // 모달 및 토스트 상태
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditProfileModal, setShowEditProfileModal] = useState(false);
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

  useEffect(() => {
    if (typeof window !== "undefined") {
      setCurrentUrl(window.location.href);
    }
  }, []);

  // 1. 유저 인증 상태에 따른 Firestore(users/{user.uid}/links) 실시간 구독 (createdAt 최신순)
  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      // 미로그인 상태: 링크 목록 초기화
      setLinks([]);
      setIsLoadingLinks(false);
      return;
    }

    setIsLoadingLinks(true);
    let isSubscribed = true;

    // 로컬스토리지에 저장된 해당 유저의 캐시 링크가 있다면 초기 표시
    try {
      const cacheKey = `mylink_links_${user.uid}`;
      const savedLinks = localStorage.getItem(cacheKey);
      if (savedLinks) {
        const parsed = JSON.parse(savedLinks);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setLinks(parsed);
        }
      }
    } catch (e) {
      console.warn("Local storage cache read error:", e);
    }

    // Firestore: users/{user.uid}/links 실시간 구독
    const unsubscribe = subscribeLinksFromFirestore(
      user.uid,
      (firestoreLinks: LinkItem[]) => {
        if (!isSubscribed) return;
        setLinks(firestoreLinks);
        setIsLoadingLinks(false);
        try {
          localStorage.setItem(`mylink_links_${user.uid}`, JSON.stringify(firestoreLinks));
        } catch (err) {
          console.error("Failed to cache links:", err);
        }
      },
      (error: Error) => {
        console.warn("Firestore 실시간 구독 에러, 단발성 조회 시도:", error);
        getLinksFromFirestore(user.uid)
          .then((firestoreLinks: LinkItem[]) => {
            if (!isSubscribed) return;
            setLinks(firestoreLinks);
            setIsLoadingLinks(false);
            try {
              localStorage.setItem(`mylink_links_${user.uid}`, JSON.stringify(firestoreLinks));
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
  }, [user, authLoading]);

  // 링크 목록 수동 새로고침 (Firestore users/{user.uid}/links 직접 재조회)
  const handleRefresh = async () => {
    if (!user || isRefreshing) return;
    setIsRefreshing(true);
    try {
      const freshLinks = await getLinksFromFirestore(user.uid);
      setLinks(freshLinks);
      try {
        localStorage.setItem(`mylink_links_${user.uid}`, JSON.stringify(freshLinks));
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

  // 링크 추가 핸들러 (Firestore: users/{user.uid}/links 저장)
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
    if (!user) {
      triggerToast("로그인 후 링크를 추가할 수 있어요.");
      return;
    }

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
      // Firestore: users/{user.uid}/links 경로에 추가
      const savedLink = await addLinkToFirestore(user.uid, newLinkData);

      // React 로컬 상태 즉시 갱신 (createdAt 기준 최신순 정렬)
      setLinks((prev) => {
        const filtered = prev.filter((item) => item.id !== savedLink.id);
        const updated = [savedLink, ...filtered];
        updated.sort(
          (a, b) =>
            new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
        );
        try {
          localStorage.setItem(`mylink_links_${user.uid}`, JSON.stringify(updated));
        } catch (e) {
          console.error(e);
        }
        return updated;
      });

      setShowAddModal(false);
      triggerToast("새 링크가 안전하게 저장되었어요");
    } catch (err) {
      console.error("Firestore 링크 추가 실패:", err);
      triggerToast("링크 저장 중 오류가 발생했어요. 다시 시도해 주세요.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // 링크 수정 핸들러 (인라인 편집 시 호출 -> Firestore: users/{user.uid}/links/{id} 갱신)
  const handleUpdateLink = async (
    id: string,
    values: { title: string; url: string }
  ) => {
    if (!user) {
      triggerToast("로그인이 필요합니다.");
      return;
    }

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
      // Firestore: users/{user.uid}/links 경로의 문서 수정
      await updateLinkInFirestore(user.uid, id, updatePayload);

      setLinks((prev) => {
        const updated = prev.map((item) =>
          item.id === id ? { ...item, ...updatePayload } : item
        );
        try {
          localStorage.setItem(`mylink_links_${user.uid}`, JSON.stringify(updated));
        } catch (e) {
          console.error(e);
        }
        return updated;
      });

      triggerToast("링크 정보가 성공적으로 수정되었어요");
    } catch (err) {
      console.error("Firestore 링크 수정 실패:", err);
      triggerToast("링크 수정 중 오류가 발생했어요. 다시 시도해 주세요.");
      throw err;
    }
  };

  // 삭제 요청 핸들러
  const handleDeleteRequest = (item: LinkItem) => {
    setItemToDelete(item);
    setShowDeleteModal(true);
  };

  // 삭제 확인 핸들러 (Firestore: users/{user.uid}/links/{id} 삭제)
  const handleConfirmDelete = async () => {
    if (!user || !itemToDelete) return;
    setIsDeleting(true);

    try {
      await deleteLinkFromFirestore(user.uid, itemToDelete.id);

      setLinks((prev) => {
        const updated = prev.filter((item) => item.id !== itemToDelete.id);
        try {
          localStorage.setItem(`mylink_links_${user.uid}`, JSON.stringify(updated));
        } catch (e) {
          console.error(e);
        }
        return updated;
      });

      triggerToast("링크가 안전하게 삭제되었어요");
      setShowDeleteModal(false);
      setItemToDelete(null);
    } catch (err) {
      console.error("Firestore 링크 삭제 실패:", err);
      triggerToast("링크 삭제 중 문제가 발생했어요. 다시 시도해 주세요.");
    } finally {
      setIsDeleting(false);
    }
  };

  // 링크 클릭 카운트 증가 핸들러
  const handleLinkClick = (item: LinkItem) => {
    if (!user) return;
    incrementLinkClickInFirestore(user.uid, item.id).catch((err) => {
      console.error("링크 클릭 수 증가 실패:", err);
    });
  };

  // 링크 이동 핸들러
  const handleOpenLink = (url: string) => {
    try {
      const targetUrl = /^https?:\/\//i.test(url) ? url : `https://${url}`;
      window.open(targetUrl, "_blank", "noopener,noreferrer");
    } catch (e) {
      console.error("Failed to open link", e);
    }
  };

  // 상단/하단 URL 복사 핸들러
  const handleCopyLink = async () => {
    try {
      if (typeof window !== "undefined") {
        await navigator.clipboard.writeText(window.location.href);
        triggerToast("프로필 주소가 복사되었어요! SNS에 공유해보세요.");
      }
    } catch (e) {
      console.error("Clipboard copy failed", e);
      triggerToast("링크 복사에 실패했어요.");
    }
  };

  // 로그인 상태에 따른 프로필 데이터 매핑 (Firestore users/{user.uid} 정보 화면 반영)
  const currentProfile: ProfileData = useMemo(() => {
    if (user) {
      const emailPrefix = user.email ? user.email.split("@")[0] : user.uid.slice(0, 8);
      // display name은 사용자 설정 displayName -> 구글 displayName -> 이메일 앞부분 -> 기본값 순으로 반영
      const computedDisplayName =
        userProfile?.displayName || user.displayName || emailPrefix || "크리에이터";

      return {
        handle: userProfile?.handle || emailPrefix,
        name: computedDisplayName,
        tagline: userProfile?.tagline || "나만의 멋진 링크를 모아두는 공간이에요",
        bio: userProfile?.bio || (user.email ? `연락처: ${user.email}` : "반가워요! 제 모든 링크를 한곳에서 확인해보세요."),
        badgeText: userProfile?.badgeText || "실시간 동기화 중",
        location: userProfile?.location || (user.email ? user.email : "대한민국"),
        avatarUrl: userProfile?.photoURL || user.photoURL || undefined,
        uid: user.uid,
        email: user.email || undefined,
      };
    }

    // 미로그인 상태 안내용 프로필
    return {
      handle: "guest",
      name: "마이링크 (MyLink)",
      tagline: "SNS에 공유할 단 하나의 프로필 링크",
      bio: "Google 로그인 후 나만의 링크를 등록하고 관리해보세요.",
      badgeText: "로그인이 필요해요",
      location: "게스트 모드",
    };
  }, [user, userProfile]);

  // 카테고리 필터링
  const availableCategories = useMemo(() => {
    const cats = new Set<string>();
    links.forEach((l) => {
      if (l.category) cats.add(l.category);
    });
    return ["all", ...Array.from(cats)];
  }, [links]);

  const filteredLinks = useMemo(() => {
    if (selectedCategory === "all") return links;
    return links.filter((item) => item.category === selectedCategory);
  }, [links, selectedCategory]);

  // 인증 상태 로딩 스켈레톤
  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#F9FAFB] dark:bg-[#101012] flex flex-col items-center justify-center p-5">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#E8F3FF] dark:bg-[#3182F6]/18 flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-[#3182F6] animate-pulse" />
          </div>
          <Loader2 className="w-5 h-5 text-[#3182F6] animate-spin" />
          <p className="text-[14px] font-medium text-[#6B7684] dark:text-[#8B95A1]">
            마이링크를 준비하고 있어요...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen bg-[#F9FAFB] dark:bg-[#101012] ${
        user ? "pb-24" : "pb-10"
      } text-[#191F28] dark:text-[#F2F4F6] font-sans antialiased selection:bg-[#E8F3FF] selection:text-[#3182F6] transition-colors`}
    >
      {/* 1. 상단 앱바 (구글 로그인/로그아웃, 유저 핸들 및 프로필) */}
      <TopAppBar
        handle={currentProfile.handle}
        maxWidthClass={user ? "max-w-[520px]" : "max-w-[520px] md:max-w-[880px]"}
        onOpenQr={() => setShowQrModal(true)}
        onCopyLink={handleCopyLink}
        onLoginSuccess={() => triggerToast("구글 계정으로 로그인되었어요!")}
      />

      {/* 메인 콘텐츠 (로그인: 모바일 퍼스트 520px / 비로그인 랜딩: 반응형 최대 880px) */}
      <main
        className={`${
          user ? "max-w-[520px]" : "max-w-[520px] md:max-w-[880px]"
        } mx-auto px-4 sm:px-5 pt-5 sm:pt-6 space-y-5`}
      >
        {/* 2. 로그인 상태에 따른 화면 분기 */}
        {!user ? (
          /* [비로그인 상태] 토스 스타일 반응형 랜딩 페이지 */
          <LandingView
            onLoginSuccess={() => triggerToast("구글 계정으로 로그인되었어요!")}
          />
        ) : (
          /* [로그인 상태] 크리에이터 프로필 카드 & 개인화된 링크 목록 */
          <>
            <ProfileCard
              profile={currentProfile}
              isLoggedIn={Boolean(user)}
              onEdit={() => setShowEditProfileModal(true)}
            />
            {/* 카테고리 칩 필터 바 */}
            {links.length > 0 && (
              <CategoryChips
                categories={availableCategories}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
              />
            )}

            {/* 링크 섹션 헤더 & 동기화 상태 & 링크 추가 버튼 */}
            <div className="flex items-center justify-between px-1 pt-1">
              <div className="flex items-center gap-2">
                <h2 className="text-[16px] font-bold text-[#191F28] dark:text-[#F2F4F6]">내 링크 목록</h2>
                <span className="text-[13px] font-bold px-2 py-0.5 rounded-full bg-[#E8F3FF] dark:bg-[#3182F6]/18 text-[#3182F6] dark:text-[#60A5FA]">
                  {filteredLinks.length}개
                </span>
                {isSyncing && (
                  <span className="flex items-center gap-1.5 text-[11px] font-semibold text-[#3182F6] dark:text-[#60A5FA] bg-[#E8F3FF] dark:bg-[#3182F6]/18 px-2.5 py-0.5 rounded-full animate-pulse transition-all">
                    <Loader2 className="w-3 h-3 animate-spin text-[#3182F6]" />
                    {isSubmitting
                      ? "추가 중..."
                      : isRefreshing
                      ? "갱신 중..."
                      : "동기화 중..."}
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
                  className="text-[#6B7684] dark:text-[#8B95A1] hover:text-[#191F28] dark:hover:text-[#F2F4F6] transition-colors disabled:opacity-40"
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

            {/* 링크 카드 목록 (TDS ListRow 패턴) */}
            <div className="space-y-3">
              {/* 백그라운드 갱신 중 인디케이터 */}
              {links.length > 0 && (isLoadingLinks || isRefreshing) && (
                <div className="flex items-center justify-center gap-2 py-1.5 px-3 rounded-full bg-[#E8F3FF]/70 dark:bg-[#3182F6]/18 text-[#3182F6] dark:text-[#60A5FA] text-[12px] font-medium mx-auto w-fit animate-in fade-in duration-200">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>최신 링크를 동기화하고 있어요...</span>
                </div>
              )}

              {isLoadingLinks && links.length === 0 ? (
                /* 스켈레톤 로딩 */
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="bg-white dark:bg-[#1B1D22] rounded-[20px] border border-[#E5E8EB] dark:border-[#2C3039] p-4 flex items-center justify-between animate-pulse"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#F2F4F6] dark:bg-[#252830]" />
                        <div className="space-y-2">
                          <div className="w-32 h-4 bg-[#F2F4F6] dark:bg-[#252830] rounded-md" />
                          <div className="w-48 h-3 bg-[#F2F4F6] dark:bg-[#252830] rounded-md" />
                        </div>
                      </div>
                      <div className="w-5 h-5 rounded-full bg-[#F2F4F6] dark:bg-[#252830]" />
                    </div>
                  ))}
                  <div className="flex items-center justify-center gap-2 py-3 text-[13px] text-[#6B7684] dark:text-[#8B95A1]">
                    <Loader2 className="w-4 h-4 text-[#3182F6] animate-spin" />
                    <span>링크 목록을 불러오는 중이에요...</span>
                  </div>
                </div>
              ) : filteredLinks.length === 0 ? (
                /* Empty state */
                <div className="bg-white dark:bg-[#1B1D22] rounded-[24px] border border-[#E5E8EB] dark:border-[#2C3039] p-9 text-center space-y-3 shadow-2xs">
                  <div className="w-12 h-12 rounded-2xl bg-[#E8F3FF] dark:bg-[#3182F6]/18 flex items-center justify-center mx-auto text-[#3182F6] dark:text-[#60A5FA]">
                    <FolderPlus className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[16px] font-bold text-[#191F28] dark:text-[#F2F4F6]">
                      등록된 링크가 아직 없어요
                    </p>
                    <p className="text-[13px] text-[#8B95A1] mt-1">
                      첫 번째 링크를 추가하여 나만의 멋진 프로필을 완성해보세요.
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="tdsPrimary"
                    size="default"
                    onClick={() => setShowAddModal(true)}
                    className="mt-2"
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    새 링크 추가하기
                  </Button>
                </div>
              ) : (
                filteredLinks.map((item) => (
                  <LinkCard
                    key={item.id}
                    item={item}
                    onOpen={handleOpenLink}
                    onLinkClick={handleLinkClick}
                    onUpdate={handleUpdateLink}
                    onDeleteRequest={handleDeleteRequest}
                  />
                ))
              )}
            </div>
          </>
        )}

        {/* 안내 푸터 */}
        <footer className="text-center py-8 text-[13px] text-[#8B95A1] space-y-1.5">
          <p className="font-medium text-[#6B7684]">
            마이링크 (MyLink) — 크리에이터 링크 집약 플랫폼
          </p>
          <p className="text-[12px]">
            나만의 모든 링크를 한 곳에서 쉽고 빠르게 공유해보세요
          </p>
        </footer>
      </main>

      {/* 4. 하단 고정 CTA (로그인 상태에서만 표시) */}
      {user && <FloatingCTA onCopyLink={handleCopyLink} />}

      {/* 5. 새 링크 추가 모달 */}
      <AddLinkDialog
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAddLink={handleAddLink}
        isSubmitting={isSubmitting}
      />

      {/* 5-1. 프로필 수정 대화상자 */}
      {user && (
        <EditProfileDialog
          isOpen={showEditProfileModal}
          onClose={() => setShowEditProfileModal(false)}
          currentProfile={currentProfile}
          onSuccess={(msg) => triggerToast(msg)}
        />
      )}

      {/* 6. 삭제 확인 모달 */}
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

      {/* 7. QR 코드 모달 */}
      <QrModal
        isOpen={showQrModal}
        onClose={() => setShowQrModal(false)}
        shareUrl={currentUrl}
      />

      {/* 8. 토스트 알림 */}
      <ToastFeedback show={showToast} message={toastMessage} />
    </div>
  );
}
