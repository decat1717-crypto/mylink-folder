"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { Link2, Sparkles } from "lucide-react";
import { LinkItem, ProfileData, UserProfile } from "@/types/link";
import { incrementLinkClickInFirestore } from "@/lib/firestore/links";
import { TopAppBar } from "@/components/TopAppBar";
import { ProfileCard } from "@/components/ProfileCard";
import { CategoryChips } from "@/components/CategoryChips";
import { LinkCard } from "@/components/LinkCard";
import { QrModal } from "@/components/QrModal";
import { ToastFeedback } from "@/components/ToastFeedback";

interface PublicProfileClientProps {
  userProfile: UserProfile;
  initialLinks: LinkItem[];
}

export function PublicProfileClient({
  userProfile,
  initialLinks,
}: PublicProfileClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [showQrModal, setShowQrModal] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [currentUrl, setCurrentUrl] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setCurrentUrl(window.location.href);
    }
  }, []);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 2200);
  };

  const handleLinkClick = (item: LinkItem) => {
    if (!userProfile.uid) return;
    incrementLinkClickInFirestore(userProfile.uid, item.id).catch((err) => {
      console.error("Failed to increment link click:", err);
    });
  };

  const handleCopyLink = async () => {
    try {
      if (typeof window !== "undefined") {
        await navigator.clipboard.writeText(window.location.href);
        triggerToast("프로필 주소가 복사되었어요!");
      }
    } catch (e) {
      console.error("Clipboard copy failed", e);
      triggerToast("링크 복사에 실패했어요.");
    }
  };

  const profileData: ProfileData = useMemo(() => {
    const displayName = userProfile.displayName || userProfile.handle || "크리에이터";
    return {
      handle: userProfile.handle || displayName,
      name: displayName,
      tagline: userProfile.tagline || "나만의 멋진 링크를 모아두는 공간이에요",
      bio: userProfile.bio || "반가워요! 제 모든 활동 채널을 한곳에서 확인해보세요.",
      badgeText: userProfile.badgeText || "공개 프로필",
      location: userProfile.location || "대한민국",
      avatarUrl: userProfile.photoURL || undefined,
      uid: userProfile.uid,
      email: userProfile.email || undefined,
    };
  }, [userProfile]);

  const availableCategories = useMemo(() => {
    const cats = new Set<string>();
    initialLinks.forEach((l) => {
      if (l.category) cats.add(l.category);
    });
    return ["all", ...Array.from(cats)];
  }, [initialLinks]);

  const filteredLinks = useMemo(() => {
    if (selectedCategory === "all") return initialLinks;
    return initialLinks.filter((item) => item.category === selectedCategory);
  }, [initialLinks, selectedCategory]);

  return (
    <div className="min-h-screen bg-[#F9FAFB] dark:bg-[#101012] pb-12 text-[#191F28] dark:text-[#F2F4F6] font-sans antialiased selection:bg-[#E8F3FF] selection:text-[#3182F6] transition-colors">
      <TopAppBar
        handle={profileData.handle}
        showShareActions={true}
        onOpenQr={() => setShowQrModal(true)}
        onCopyLink={handleCopyLink}
        onLoginSuccess={() => triggerToast("구글 계정으로 로그인되었어요!")}
      />

      <main className="max-w-[520px] mx-auto px-4 sm:px-5 pt-5 sm:pt-6 space-y-5">
        {/* 읽기 전용 프로필 카드 (onEdit 미전달) */}
        <ProfileCard profile={profileData} isLoggedIn={true} />

        {/* 카테고리 필터 바 */}
        {initialLinks.length > 0 && (
          <CategoryChips
            categories={availableCategories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        )}

        {/* 링크 섹션 헤더 */}
        <div className="flex items-center justify-between px-1 pt-1">
          <div className="flex items-center gap-2">
            <h2 className="text-[16px] font-bold text-[#191F28] dark:text-[#F2F4F6]">링크 목록</h2>
            <span className="text-[13px] font-bold px-2 py-0.5 rounded-full bg-[#E8F3FF] dark:bg-[#3182F6]/18 text-[#3182F6] dark:text-[#60A5FA]">
              {filteredLinks.length}개
            </span>
          </div>
        </div>

        {/* 읽기 전용 링크 카드 목록 */}
        <div className="space-y-3">
          {filteredLinks.length === 0 ? (
            <div className="bg-white dark:bg-[#1B1D22] rounded-[24px] border border-[#E5E8EB] dark:border-[#2C3039] p-9 text-center space-y-2.5 shadow-2xs">
              <div className="w-12 h-12 rounded-2xl bg-[#F2F4F6] dark:bg-[#252830] flex items-center justify-center mx-auto text-[#8B95A1]">
                <Link2 className="w-6 h-6" />
              </div>
              <p className="text-[15px] font-bold text-[#191F28] dark:text-[#F2F4F6]">
                등록된 링크가 아직 없어요
              </p>
              <p className="text-[13px] text-[#8B95A1]">
                크리에이터가 곧 새로운 링크를 추가할 예정이에요.
              </p>
            </div>
          ) : (
            filteredLinks.map((item) => (
              <LinkCard
                key={item.id}
                item={item}
                readOnly={true}
                onLinkClick={handleLinkClick}
              />
            ))
          )}
        </div>

        {/* 하단 브랜딩 */}
        <div className="pt-4 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#6B7684] dark:text-[#8B95A1] hover:text-[#3182F6] dark:hover:text-[#60A5FA] transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#3182F6]" />
            <span>마이링크에서 내 링크 페이지 만들기</span>
          </Link>
        </div>
      </main>

      <QrModal
        isOpen={showQrModal}
        onClose={() => setShowQrModal(false)}
        shareUrl={currentUrl}
      />

      <ToastFeedback show={showToast} message={toastMessage} />
    </div>
  );
}
