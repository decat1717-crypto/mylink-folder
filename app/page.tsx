"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Plus } from "lucide-react";
import initialData from "@/data/links.json";
import { LinkItem, ProfileData } from "@/types/link";
import { Button } from "@/components/ui/button";

// 재사용 컴포넌트 import
import { TopAppBar } from "@/components/TopAppBar";
import { ProfileCard } from "@/components/ProfileCard";
import { CategoryChips } from "@/components/CategoryChips";
import { LinkCard } from "@/components/LinkCard";
import { AddLinkDialog } from "@/components/AddLinkDialog";
import { QrModal } from "@/components/QrModal";
import { FloatingCTA } from "@/components/FloatingCTA";
import { ToastFeedback } from "@/components/ToastFeedback";

export default function MyLinkProfilePage() {
  const [profile, setProfile] = useState<ProfileData>(initialData.data.profile);
  const [links, setLinks] = useState<LinkItem[]>(initialData.data.links);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [isLoaded, setIsLoaded] = useState(false);

  // 모달 및 토스트 상태
  const [showAddModal, setShowAddModal] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [currentUrl, setCurrentUrl] = useState("");

  // 1. 로컬스토리지에서 프로필 및 링크 불러오기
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

      const savedLinks = localStorage.getItem("mylink_links");
      if (savedLinks) {
        setLinks(JSON.parse(savedLinks));
      } else {
        localStorage.setItem("mylink_links", JSON.stringify(initialData.data.links));
      }
    } catch (e) {
      console.error("Failed to load from localStorage", e);
    } finally {
      setIsLoaded(true);
    }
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

  // 링크 추가 핸들러
  const handleAddLink = ({
    title,
    subtitle,
    url,
    category,
  }: {
    title: string;
    subtitle: string;
    url: string;
    category: string;
  }) => {
    let formattedUrl = url;
    if (!/^https?:\/\//i.test(formattedUrl) && !/^mailto:/i.test(formattedUrl)) {
      formattedUrl = "https://" + formattedUrl;
    }

    // 카테고리에 맞는 기본 아이콘 유추
    let defaultIcon = "ArrowUpRight";
    if (category === "social") {
      if (formattedUrl.includes("youtube.com")) defaultIcon = "Youtube";
      else if (formattedUrl.includes("instagram.com")) defaultIcon = "Instagram";
      else defaultIcon = "ArrowUpRight";
    } else if (category === "portfolio") defaultIcon = "FolderGit2";
    else if (category === "blog") defaultIcon = "BookOpen";
    else if (category === "dev") defaultIcon = "Github";
    else if (category === "newsletter") defaultIcon = "Mail";
    else if (category === "community") defaultIcon = "MessageCircle";
    else if (category === "contact") defaultIcon = "Coffee";

    const newLink: LinkItem = {
      id: `link-${Date.now()}`,
      title,
      subtitle: subtitle || "바로가기",
      url: formattedUrl,
      category,
      icon: defaultIcon,
      isPinned: false,
      isActive: true,
      clicks: 0,
      createdAt: new Date().toISOString(),
    };

    saveLinksToStorage([newLink, ...links]);
    setShowAddModal(false);
  };

  // 링크 삭제
  const handleDeleteLink = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = links.filter((l) => l.id !== id);
    saveLinksToStorage(updated);
  };

  // 링크 클릭 핸들러 (통계 또는 확장용)
  const handleOpenLink = (url: string) => {
    // a 태그 target="_blank"로 자동 열림
  };

  // 프로필 공유 링크 클립보드 복사
  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  // 카테고리 필터링 및 핀 고정 정렬
  const filteredLinks = useMemo(() => {
    let result = links;
    if (selectedCategory !== "all") {
      result = result.filter((item) => item.category === selectedCategory);
    }
    return [...result].sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return 0;
    });
  }, [links, selectedCategory]);

  // 사용 가능한 카테고리 추출
  const availableCategories = useMemo(() => {
    const cats = new Set(links.map((l) => l.category).filter(Boolean));
    return ["all", ...Array.from(cats)] as string[];
  }, [links]);

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#191F28] font-pretendard pb-28">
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

        {/* 4. 링크 섹션 헤더 & 링크 추가 버튼 */}
        <div className="flex items-center justify-between px-1 pt-1">
          <div className="flex items-center gap-2">
            <h2 className="text-[16px] font-bold text-[#191F28]">링크 목록</h2>
            <span className="text-[13px] font-bold px-2 py-0.5 rounded-full bg-[#E8F3FF] text-[#3182F6]">
              {filteredLinks.length}개
            </span>
          </div>
          <Button
            type="button"
            variant="tdsLightBlue"
            size="s"
            onClick={() => setShowAddModal(true)}
          >
            <Plus className="w-3.5 h-3.5" />
            링크 추가
          </Button>
        </div>

        {/* 5. 링크 카드 목록 (TDS ListRow 패턴) */}
        <div className="space-y-3">
          {filteredLinks.length === 0 ? (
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
                onDelete={handleDeleteLink}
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
      />

      {/* 9. QR 코드 모달 */}
      <QrModal
        isOpen={showQrModal}
        onClose={() => setShowQrModal(false)}
        shareUrl={currentUrl}
      />

      {/* 10. 토스트 알림 */}
      <ToastFeedback show={copied} />
    </div>
  );
}
