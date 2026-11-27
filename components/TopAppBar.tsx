"use client";

import React from "react";
import { Share2, QrCode, LogOut, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth/AuthContext";

interface TopAppBarProps {
  handle?: string;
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
  onOpenQr,
  onCopyLink,
  onLoginSuccess,
}: TopAppBarProps) {
  const { user, userProfile, loading, isLoggingIn, loginWithGoogle, logout } = useAuth();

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

  return (
    <header className="sticky top-0 z-30 bg-[#F9FAFB]/90 backdrop-blur-md border-b border-[#E5E8EB] transition-colors">
      <div className="max-w-[520px] mx-auto h-14 px-4 sm:px-5 flex items-center justify-between">
        {/* 좌측: 유저 핸들 or 서비스 로고 */}
        <div className="flex items-center gap-2 min-w-0">
          {user ? (
            <div className="flex items-center gap-2 truncate">
              <span className="text-[16px] sm:text-[17px] font-bold text-[#191F28] tracking-tight truncate">
                @{displayHandle}
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <span className="flex items-center justify-center w-7 h-7 rounded-[8px] bg-[#3182F6]/10 text-[#3182F6] font-extrabold text-[14px]">
                <Sparkles className="w-4 h-4 text-[#3182F6]" />
              </span>
              <span className="text-[17px] font-bold text-[#191F28] tracking-tight">
                마이링크
              </span>
            </div>
          )}
        </div>

        {/* 우측: 로그인 액션 및 액션 버튼들 */}
        <div className="flex items-center gap-1.5">
          {loading ? (
            <div className="h-8 w-8 flex items-center justify-center">
              <Loader2 className="w-4 h-4 text-[#8B95A1] animate-spin" />
            </div>
          ) : user ? (
            <>
              {/* QR 버튼 */}
              {onOpenQr && (
                <Button
                  type="button"
                  variant="tdsGhost"
                  size="icon"
                  onClick={onOpenQr}
                  aria-label="QR 코드 보기"
                  title="QR 코드 보기"
                  className="h-9 w-9 rounded-full"
                >
                  <QrCode className="w-4.5 h-4.5 text-[#4E5968]" />
                </Button>
              )}

              {/* 링크 복사 버튼 */}
              {onCopyLink && (
                <Button
                  type="button"
                  variant="tdsGhost"
                  size="icon"
                  onClick={onCopyLink}
                  aria-label="링크 복사하기"
                  title="링크 복사하기"
                  className="h-9 w-9 rounded-full"
                >
                  <Share2 className="w-4.5 h-4.5 text-[#4E5968]" />
                </Button>
              )}

              {/* 유저 아바타 썸네일 */}
              <div
                className="w-8 h-8 rounded-full overflow-hidden bg-[#E8F3FF] border border-[#D1E6FF] flex items-center justify-center text-[#3182F6] text-xs font-bold shrink-0 ml-1"
                title={`${displayHandle} (${user.email || ""})`}
              >
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={displayHandle}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <span>{displayHandle[0].toUpperCase()}</span>
                )}
              </div>

              {/* 로그아웃 버튼 */}
              <Button
                type="button"
                variant="tdsGhost"
                size="icon"
                onClick={logout}
                aria-label="로그아웃"
                title="로그아웃"
                className="h-9 w-9 rounded-full text-[#8B95A1] hover:text-[#E92C2C] hover:bg-red-50"
              >
                <LogOut className="w-4.5 h-4.5" />
              </Button>
            </>
          ) : (
            /* 비로그인: 구글 소셜 로그인 버튼 */
            <Button
              type="button"
              variant="outline"
              size="s"
              onClick={handleLogin}
              disabled={isLoggingIn}
              className="h-9 px-3.5 rounded-full border border-[#D1D6DB] bg-white hover:bg-[#F2F4F6] text-[#333D4B] font-semibold text-[13px] shadow-2xs gap-2 transition-all active:scale-[0.98]"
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
