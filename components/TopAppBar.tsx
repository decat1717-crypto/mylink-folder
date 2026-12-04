"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Share2,
  QrCode,
  LogOut,
  Loader2,
  Sparkles,
  User as UserIcon,
  ExternalLink,
  Home,
  ChevronDown,
  BarChart3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useAuth } from "@/lib/auth/AuthContext";

interface TopAppBarProps {
  handle?: string;
  showShareActions?: boolean;
  maxWidthClass?: string;
  onOpenQr?: () => void;
  onCopyLink?: () => void;
  onLoginSuccess?: () => void;
}

function GoogleGIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.66v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.15z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.24v3.15C3.26 21.4 7.33 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.24C.45 8.15 0 9.99 0 12s.45 3.85 1.24 5.42l4.04-3.15z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.6 1.24 6.58l4.04 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
      />
    </svg>
  );
}

export function TopAppBar({
  handle,
  showShareActions = false,
  maxWidthClass = "max-w-[520px]",
  onOpenQr,
  onCopyLink,
  onLoginSuccess,
}: TopAppBarProps) {
  const { user, userProfile, loading, isLoggingIn, loginWithGoogle, logout } = useAuth();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleLogin = async () => {
    try {
      await loginWithGoogle();
      if (onLoginSuccess) onLoginSuccess();
    } catch (e) {
      console.error(e);
    }
  };

  const displayHandle =
    userProfile?.handle ||
    (user?.email ? user.email.split("@")[0] : null) ||
    handle ||
    "mylink";

  const myDisplayName =
    userProfile?.displayName ||
    user?.displayName ||
    (user?.email ? user.email.split("@")[0] : null);

  const myPageHref = myDisplayName ? `/${encodeURIComponent(myDisplayName)}` : "/";

  return (
    <header className="sticky top-0 z-30 bg-[#F9FAFB]/90 dark:bg-[#101012]/90 backdrop-blur-md border-b border-[#E5E8EB] dark:border-[#2C3039] transition-colors">
      <div className={`${maxWidthClass} mx-auto h-14 px-4 sm:px-5 flex items-center justify-between gap-2 transition-all`}>
        {/* 좌측: 유저 핸들 or 서비스 로고 (홈 이동) */}
        <div className="flex items-center gap-2 min-w-0">
          {user ? (
            <Link
              href="/"
              className="flex items-center gap-2 truncate hover:opacity-80 transition-opacity"
              title="홈으로 이동"
            >
              <span className="text-[16px] sm:text-[17px] font-bold text-[#191F28] dark:text-[#F2F4F6] tracking-tight truncate">
                @{displayHandle}
              </span>
            </Link>
          ) : (
            <Link href="/" className="flex items-center gap-1.5 hover:opacity-80 transition-opacity">
              <span className="flex items-center justify-center w-7 h-7 rounded-[8px] bg-[#3182F6]/10 dark:bg-[#3182F6]/20 text-[#3182F6] font-extrabold text-[14px]">
                <Sparkles className="w-4 h-4 text-[#3182F6]" />
              </span>
              <span className="text-[17px] font-bold text-[#191F28] dark:text-[#F2F4F6] tracking-tight">
                마이링크
              </span>
            </Link>
          )}
        </div>

        {/* 우측: 테마 전환, 내 페이지 메뉴, QR/공유, 프로필 드롭다운 / 로그인 */}
        <div className="flex items-center gap-1.5">
          {/* 라이트/다크 테마 전환 버튼 */}
          <ThemeToggle />

          {/* QR 버튼 */}
          {onOpenQr && (user || showShareActions) && (
            <Button
              type="button"
              variant="tdsGhost"
              size="icon"
              onClick={onOpenQr}
              aria-label="QR 코드 보기"
              title="QR 코드 보기"
              className="h-9 w-9 rounded-full"
            >
              <QrCode className="w-4.5 h-4.5 text-[#4E5968] dark:text-[#B0B8C1]" />
            </Button>
          )}

          {/* 링크 복사 버튼 */}
          {onCopyLink && (user || showShareActions) && (
            <Button
              type="button"
              variant="tdsGhost"
              size="icon"
              onClick={onCopyLink}
              aria-label="링크 복사하기"
              title="링크 복사하기"
              className="h-9 w-9 rounded-full"
            >
              <Share2 className="w-4.5 h-4.5 text-[#4E5968] dark:text-[#B0B8C1]" />
            </Button>
          )}

          {loading ? (
            <div className="h-8 w-8 flex items-center justify-center">
              <Loader2 className="w-4 h-4 text-[#8B95A1] animate-spin" />
            </div>
          ) : user ? (
            <>
              {/* 헤더: 내 개인별 페이지 이동 메뉴 */}
              {myDisplayName && (
                <Link
                  href={myPageHref}
                  className="inline-flex items-center gap-1 h-8 px-2.5 rounded-full bg-[#E8F3FF] dark:bg-[#3182F6]/15 hover:bg-[#D5E9FF] dark:hover:bg-[#3182F6]/25 text-[#3182F6] dark:text-[#60A5FA] text-[12px] font-semibold transition-colors shrink-0"
                  title="내 공개 프로필 페이지 보기"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>내 페이지</span>
                </Link>
              )}

              {/* 프로필 드롭다운 */}
              <div className="relative ml-0.5" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setIsDropdownOpen((prev) => !prev)}
                  aria-haspopup="menu"
                  aria-expanded={isDropdownOpen}
                  aria-label="프로필 메뉴 열기"
                  className="flex items-center gap-1 rounded-full p-0.5 pr-1.5 hover:bg-[#F2F4F6] dark:hover:bg-[#252830] transition-colors cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-full overflow-hidden bg-[#E8F3FF] dark:bg-[#3182F6]/20 border border-[#D1E6FF] dark:border-[#3182F6]/30 flex items-center justify-center text-[#3182F6] text-xs font-bold shrink-0">
                    {userProfile?.photoURL || user.photoURL ? (
                      <img
                        src={userProfile?.photoURL || user.photoURL || ""}
                        alt={displayHandle}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <span>{displayHandle[0].toUpperCase()}</span>
                    )}
                  </div>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-[#6B7684] dark:text-[#8B95A1] transition-transform duration-150 ${
                      isDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isDropdownOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-2 w-56 rounded-[18px] bg-white dark:bg-[#1B1D22] border border-[#E5E8EB] dark:border-[#2C3039] shadow-lg py-1.5 z-50 animate-in fade-in zoom-in-95 duration-150"
                  >
                    <div className="px-3.5 py-2.5 border-b border-[#F2F4F6] dark:border-[#252830]">
                      <p className="text-[13px] font-bold text-[#191F28] dark:text-[#F2F4F6] truncate">
                        {myDisplayName || displayHandle}
                      </p>
                      {user.email && (
                        <p className="text-[11px] text-[#8B95A1] truncate mt-0.5">
                          {user.email}
                        </p>
                      )}
                    </div>

                    <div className="py-1">
                      <Link
                        href="/"
                        role="menuitem"
                        onClick={() => setIsDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-3.5 py-2 text-[13px] font-medium text-[#333D4B] dark:text-[#D1D6DB] hover:bg-[#F9FAFB] dark:hover:bg-[#252830] hover:text-[#191F28] dark:hover:text-[#F2F4F6] transition-colors"
                      >
                        <Home className="w-4 h-4 text-[#6B7684] dark:text-[#8B95A1]" />
                        <span>내 링크 관리 (홈)</span>
                      </Link>

                      <Link
                        href="/stats"
                        role="menuitem"
                        onClick={() => setIsDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-3.5 py-2 text-[13px] font-medium text-[#333D4B] dark:text-[#D1D6DB] hover:bg-[#F9FAFB] dark:hover:bg-[#252830] hover:text-[#191F28] dark:hover:text-[#F2F4F6] transition-colors"
                      >
                        <BarChart3 className="w-4 h-4 text-[#6B7684] dark:text-[#8B95A1]" />
                        <span>링크 통계</span>
                      </Link>

                      {myDisplayName && (
                        <Link
                          href={myPageHref}
                          role="menuitem"
                          onClick={() => setIsDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-3.5 py-2 text-[13px] font-semibold text-[#3182F6] dark:text-[#60A5FA] hover:bg-[#E8F3FF]/60 dark:hover:bg-[#3182F6]/15 transition-colors"
                        >
                          <UserIcon className="w-4 h-4 text-[#3182F6] dark:text-[#60A5FA]" />
                          <span className="truncate">내 공개 페이지 (/{myDisplayName})</span>
                        </Link>
                      )}
                    </div>

                    <div className="border-t border-[#F2F4F6] dark:border-[#252830] pt-1">
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setIsDropdownOpen(false);
                          logout();
                        }}
                        className="w-full flex items-center gap-2.5 px-3.5 py-2 text-[13px] font-medium text-[#F04452] dark:text-[#F87171] hover:bg-[#FEECEE]/60 dark:hover:bg-[#F04452]/15 transition-colors text-left cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>로그아웃</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            /* 비로그인: 구글 소셜 로그인 버튼 */
            <Button
              type="button"
              variant="outline"
              size="s"
              onClick={handleLogin}
              disabled={isLoggingIn}
              className="h-9 px-3.5 rounded-full border border-[#D1D6DB] dark:border-[#2C3039] bg-white dark:bg-[#1B1D22] hover:bg-[#F2F4F6] dark:hover:bg-[#252830] text-[#333D4B] dark:text-[#F2F4F6] font-semibold text-[13px] shadow-2xs gap-2 transition-all active:scale-[0.98]"
            >
              {isLoggingIn ? (
                <Loader2 className="w-4 h-4 animate-spin text-[#3182F6]" />
              ) : (
                <GoogleGIcon className="w-4 h-4 shrink-0" />
              )}
              <span>Google 로그인</span>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
