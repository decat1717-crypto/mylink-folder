"use client";

import React, { useState, useEffect } from "react";
import {
  Share2,
  QrCode,
  Check,
  ChevronRight,
  ExternalLink,
  Plus,
  Trash2,
  X,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

interface LinkItem {
  id: string;
  title: string;
  subtitle: string;
  url: string;
}

interface ProfileData {
  handle: string;
  name: string;
  tagline: string;
  bio: string;
  badgeText: string;
  location: string;
}

const DEFAULT_PROFILE: ProfileData = {
  handle: "creative_daeun",
  name: "김다은",
  tagline: "디지털 콘텐츠 크리에이터",
  bio: "작은 일상과 생각들을 기록해요. 아래 링크에서 제 콘텐츠들을 확인해보세요!",
  badgeText: "새로운 작업 진행 중",
  location: "서울",
};

const DEFAULT_LINKS: LinkItem[] = [
  {
    id: "1",
    title: "유튜브 채널",
    subtitle: "일상 브이로그 & 디자인 이야기",
    url: "https://youtube.com",
  },
  {
    id: "2",
    title: "인스타그램",
    subtitle: "@creative_daeun 일상 사진",
    url: "https://instagram.com",
  },
  {
    id: "3",
    title: "포트폴리오 노션",
    subtitle: "프로젝트 작업물 아카이브",
    url: "https://notion.so",
  },
  {
    id: "4",
    title: "브런치 에세이",
    subtitle: "기록과 생각 모음",
    url: "https://brunch.co.kr",
  },
];

export default function MyLinkProfilePage() {
  const [profile, setProfile] = useState<ProfileData>(DEFAULT_PROFILE);
  const [links, setLinks] = useState<LinkItem[]>(DEFAULT_LINKS);
  const [isLoaded, setIsLoaded] = useState(false);

  // 모달 및 토스트 상태
  const [showAddModal, setShowAddModal] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);
  const [copied, setCopied] = useState(false);

  // 새 링크 인풋 상태
  const [newTitle, setNewTitle] = useState("");
  const [newSubtitle, setNewSubtitle] = useState("");
  const [newUrl, setNewUrl] = useState("");

  // 1. 로컬스토리지에서 프로필 및 링크 불러오기
  useEffect(() => {
    try {
      const savedProfile = localStorage.getItem("mylink_profile");
      if (savedProfile) {
        setProfile(JSON.parse(savedProfile));
      }

      const savedLinks = localStorage.getItem("mylink_links");
      if (savedLinks) {
        setLinks(JSON.parse(savedLinks));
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

  // 링크 추가
  const handleAddLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newUrl.trim()) return;

    let formattedUrl = newUrl.trim();
    if (!/^https?:\/\//i.test(formattedUrl) && !/^mailto:/i.test(formattedUrl)) {
      formattedUrl = "https://" + formattedUrl;
    }

    const newLink: LinkItem = {
      id: Date.now().toString(),
      title: newTitle.trim(),
      subtitle: newSubtitle.trim() || "바로가기",
      url: formattedUrl,
    };

    saveLinksToStorage([...links, newLink]);
    setNewTitle("");
    setNewSubtitle("");
    setNewUrl("");
    setShowAddModal(false);
  };

  // 링크 삭제
  const handleDeleteLink = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = links.filter((l) => l.id !== id);
    saveLinksToStorage(updated);
  };

  // 프로필 링크 복사
  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  // 링크 이동
  const handleOpenLink = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#191F28] font-pretendard pb-28">
      {/* 1. 상단 앱바 (TDS TopApp Bar 56px) */}
      <header className="sticky top-0 z-30 bg-[#F9FAFB]/90 backdrop-blur-md border-b border-[#E5E8EB]">
        <div className="max-w-[520px] mx-auto h-14 px-5 flex items-center justify-between">
          <span className="text-[17px] font-bold text-[#191F28] tracking-tight">
            @{profile.handle}
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setShowQrModal(true)}
              className="w-10 h-10 flex items-center justify-center rounded-full text-[#4E5968] hover:bg-[#F2F4F6] active:bg-[#E5E8EB] transition-colors"
              aria-label="QR 코드 보기"
            >
              <QrCode className="w-5 h-5" />
            </button>
            <button
              onClick={handleCopyLink}
              className="w-10 h-10 flex items-center justify-center rounded-full text-[#4E5968] hover:bg-[#F2F4F6] active:bg-[#E5E8EB] transition-colors"
              aria-label="링크 복사하기"
            >
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* 메인 프로필 콘텐츠 (모바일 퍼스트 520px Max) */}
      <main className="max-w-[520px] mx-auto px-5 pt-6 space-y-5">
        {/* 2. 프로필 카드 (TDS 24px Radius) */}
        <section className="bg-white rounded-[24px] border border-[#E5E8EB] p-6 shadow-sm">
          <div className="flex items-start gap-4">
            {/* 아바타 (60px rounded-full) */}
            <div className="w-[60px] h-[60px] rounded-full bg-[#E8F3FF] border border-[#D1E6FF] flex items-center justify-center text-[#3182F6] text-xl font-bold shrink-0">
              {profile.name[0]}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-[22px] font-bold text-[#191F28] tracking-tight">
                  {profile.name}
                </h1>
                <span className="inline-flex items-center px-2 py-0.5 rounded-[6px] text-[12px] font-semibold bg-[#E8F3FF] text-[#3182F6]">
                  크리에이터
                </span>
              </div>
              <p className="mt-1 text-[14px] font-semibold text-[#191F28]">
                {profile.tagline}
              </p>
              <p className="mt-1 text-[13px] text-[#4E5968] leading-relaxed">
                {profile.bio}
              </p>
            </div>
          </div>

          {/* 상태 뱃지 */}
          <div className="mt-5 p-3.5 bg-[#F9FAFB] rounded-[16px] border border-[#E5E8EB] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#1a7f4b]" />
              <span className="text-[13px] font-semibold text-[#191F28]">
                {profile.badgeText}
              </span>
            </div>
            <span className="text-[12px] text-[#6B7684]">{profile.location}</span>
          </div>
        </section>

        {/* 3. 링크 헤더 & 새 링크 추가 버튼 */}
        <div className="flex items-center justify-between px-1 pt-1">
          <h2 className="text-[16px] font-bold text-[#191F28]">
            링크 목록 <span className="text-[#3182F6]">{links.length}</span>
          </h2>
          <button
            onClick={() => setShowAddModal(true)}
            className="h-8 px-3 rounded-[10px] bg-[#E8F3FF] hover:bg-[#D1E6FF] text-[#3182F6] text-[13px] font-semibold flex items-center gap-1 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            링크 추가
          </button>
        </div>

        {/* 4. 등록된 버튼 링크 목록 (TDS ListRow 패턴) */}
        <div className="space-y-3">
          {links.length === 0 ? (
            <div className="bg-white rounded-[20px] border border-[#E5E8EB] p-8 text-center text-[#8B95A1] text-[14px]">
              아직 등록된 링크가 없어요. 상단의 '링크 추가' 버튼을 눌러보세요!
            </div>
          ) : (
            links.map((item) => (
              <div
                key={item.id}
                onClick={() => handleOpenLink(item.url)}
                className="w-full text-left bg-white hover:bg-[#F9FAFB] active:bg-[#F2F4F6] rounded-[20px] border border-[#E5E8EB] p-4 shadow-sm active:scale-[0.985] transition-all group flex items-center justify-between cursor-pointer"
              >
                <div className="flex items-center gap-3.5 min-w-0 flex-1">
                  <div className="w-11 h-11 rounded-[14px] bg-[#F2F4F6] flex items-center justify-center text-[#3182F6] group-hover:scale-105 transition-transform shrink-0">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1 pr-2">
                    <div className="text-[15px] font-bold text-[#191F28] truncate">
                      {item.title}
                    </div>
                    <div className="text-[13px] text-[#6B7684] truncate mt-0.5">
                      {item.subtitle}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={(e) => handleDeleteLink(item.id, e)}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-[#B0B8C1] hover:text-[#F04452] hover:bg-[#FEECEE] transition-colors"
                    aria-label="링크 삭제"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <ChevronRight className="w-4 h-4 text-[#8B95A1] group-hover:text-[#3182F6] transition-colors" />
                </div>
              </div>
            ))
          )}
        </div>

        {/* 안내 푸터 */}
        <footer className="text-center py-6 text-[13px] text-[#8B95A1] space-y-1">
          <p>마이링크 (MyLink) — 토스 디자인 시스템(TDS) 스타일</p>
          <p>데이터는 브라우저 로컬 스토리지에 안전하게 저장돼요.</p>
        </footer>
      </main>

      {/* 5. 하단 고정 CTA (TDS BottomCTA 56px) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 pointer-events-none">
        <div className="h-8 bg-gradient-to-t from-[#F9FAFB] to-transparent" />
        <div className="bg-[#F9FAFB] px-5 pb-5 pt-1 pointer-events-auto">
          <div className="max-w-[520px] mx-auto">
            <button
              onClick={handleCopyLink}
              className="w-full h-14 rounded-[16px] bg-[#3182F6] hover:bg-[#1b64da] active:bg-[#1252b8] text-white text-[17px] font-bold flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <Share2 className="w-5 h-5" />
              내 링크 복사해서 공유하기
            </button>
          </div>
        </div>
      </div>

      {/* 6. 새 링크 추가 모달 (TDS Dialog) */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="relative w-full max-w-[380px] bg-white rounded-[24px] p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-[#F2F4F6]">
              <h3 className="text-[18px] font-bold text-[#191F28]">새 링크 추가</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#8B95A1] hover:bg-[#F2F4F6]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddLink} className="space-y-4">
              <div>
                <label className="block text-[13px] font-semibold text-[#4E5968] mb-1.5">
                  링크 제목 <span className="text-[#3182F6]">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="예: 유튜브 채널 바로가기"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full h-12 px-4 rounded-[12px] bg-[#F9FAFB] border border-[#E5E8EB] text-[15px] text-[#191F28] focus:border-[#3182F6] focus:bg-white focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-[13px] font-semibold text-[#4E5968] mb-1.5">
                  보조 문구 (선택)
                </label>
                <input
                  type="text"
                  placeholder="예: 매주 목요일 영상 업로드"
                  value={newSubtitle}
                  onChange={(e) => setNewSubtitle(e.target.value)}
                  className="w-full h-12 px-4 rounded-[12px] bg-[#F9FAFB] border border-[#E5E8EB] text-[15px] text-[#191F28] focus:border-[#3182F6] focus:bg-white focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-[13px] font-semibold text-[#4E5968] mb-1.5">
                  URL 주소 <span className="text-[#3182F6]">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="https://..."
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  className="w-full h-12 px-4 rounded-[12px] bg-[#F9FAFB] border border-[#E5E8EB] text-[15px] text-[#191F28] focus:border-[#3182F6] focus:bg-white focus:outline-none transition-all"
                />
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 h-12 rounded-[14px] bg-[#F2F4F6] text-[#4E5968] text-[15px] font-semibold hover:bg-[#E5E8EB] transition-colors"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="flex-1 h-12 rounded-[14px] bg-[#3182F6] text-white text-[15px] font-bold hover:bg-[#1b64da] transition-colors shadow-sm"
                >
                  추가하기
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 7. QR 코드 팝업 */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="relative w-full max-w-[360px] bg-white rounded-[24px] p-6 shadow-2xl text-center space-y-4">
            <button
              onClick={() => setShowQrModal(false)}
              className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full text-[#8B95A1] hover:bg-[#F2F4F6] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="pt-2">
              <h2 className="text-[19px] font-bold text-[#191F28]">프로필 QR 코드</h2>
              <p className="text-[14px] text-[#6B7684] mt-1">
                카메라로 스캔하면 바로 프로필을 열 수 있어요.
              </p>
            </div>

            <div className="p-4 bg-[#F9FAFB] rounded-[20px] border border-[#E5E8EB] inline-block">
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(
                  typeof window !== "undefined" ? window.location.href : "https://example.com"
                )}`}
                alt="프로필 QR 코드"
                className="w-40 h-40 object-contain mx-auto"
              />
            </div>

            <button
              onClick={() => setShowQrModal(false)}
              className="w-full h-12 rounded-[14px] bg-[#F2F4F6] hover:bg-[#E5E8EB] active:bg-[#D1D6DB] text-[#191F28] text-[15px] font-semibold transition-colors"
            >
              닫기
            </button>
          </div>
        </div>
      )}

      {/* 8. 복사 완료 토스트 알림 */}
      {copied && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 px-4 py-3 bg-[#191F28] text-white rounded-[14px] shadow-lg text-[14px] font-medium">
          <div className="w-5 h-5 rounded-full bg-[#1a7f4b] flex items-center justify-center text-white shrink-0">
            <Check className="w-3.5 h-3.5 stroke-[3]" />
          </div>
          <span>프로필 링크가 복사되었어요</span>
        </div>
      )}
    </div>
  );
}
