"use client";

import React, { useState } from "react";
import { Pencil } from "lucide-react";
import { ProfileData } from "@/types/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ProfileCardProps {
  profile: ProfileData;
  isLoggedIn?: boolean;
  onEdit?: () => void;
}

export function ProfileCard({
  profile,
  isLoggedIn = false,
  onEdit,
}: ProfileCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="bg-white dark:bg-[#1B1D22] rounded-[24px] border border-[#E5E8EB] dark:border-[#2C3039] p-5 sm:p-6 shadow-xs transition-all">
      <div className="flex items-start gap-3 sm:gap-4">
        {/* 아바타 (64px rounded-full) */}
        <div className="relative w-16 h-16 rounded-full overflow-hidden bg-[#E8F3FF] dark:bg-[#3182F6]/20 border-2 border-[#D1E6FF] dark:border-[#3182F6]/30 flex items-center justify-center text-[#3182F6] text-xl font-bold shrink-0 shadow-2xs">
          {profile.avatarUrl && !imgError ? (
            <img
              src={profile.avatarUrl}
              alt={profile.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
              onError={() => setImgError(true)}
            />
          ) : (
            <span>{profile.name ? profile.name[0].toUpperCase() : "U"}</span>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-[20px] sm:text-[22px] font-bold text-[#191F28] dark:text-[#F2F4F6] tracking-tight truncate">
              {profile.name}
            </h1>
            {isLoggedIn ? (
              <Badge
                variant="tossBlue"
                className="font-semibold text-[11px] px-2 py-0.5 rounded-[6px]"
              >
                인증 크리에이터
              </Badge>
            ) : (
              <Badge
                variant="secondary"
                className="font-medium text-[11px] px-2 py-0.5 rounded-[6px] bg-[#F2F4F6] dark:bg-[#252830] text-[#6B7684] dark:text-[#8B95A1]"
              >
                게스트
              </Badge>
            )}
          </div>

          <p className="mt-1 text-[13px] sm:text-[14px] font-semibold text-[#191F28] dark:text-[#E5E8EB] leading-snug">
            {profile.tagline}
          </p>
          <p className="mt-1 text-[12px] sm:text-[13px] text-[#4E5968] dark:text-[#B0B8C1] leading-relaxed">
            {profile.bio}
          </p>
        </div>

        {/* 프로필 수정 버튼 (로그인 시) */}
        {isLoggedIn && onEdit && (
          <Button
            type="button"
            variant="tdsSecondary"
            size="s"
            onClick={onEdit}
            className="shrink-0 h-8 px-2.5 rounded-[10px] text-[12px] font-semibold text-[#4E5968] dark:text-[#D1D6DB] hover:text-[#191F28] dark:hover:text-[#F2F4F6] gap-1"
            aria-label="프로필 수정"
          >
            <Pencil className="w-3.5 h-3.5 text-[#6B7684] dark:text-[#8B95A1]" />
            <span>수정</span>
          </Button>
        )}
      </div>

      {/* 활동 상태 바 */}
      <div className="mt-4 pt-3.5 border-t border-[#F2F4F6] dark:border-[#252830] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span
              className={`animate-ping absolute inline-flex h-full w-full rounded-full ${
                isLoggedIn ? "bg-[#1a7f4b] dark:bg-[#34D399]" : "bg-[#8B95A1]"
              } opacity-75`}
            />
            <span
              className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                isLoggedIn ? "bg-[#1a7f4b] dark:bg-[#34D399]" : "bg-[#8B95A1]"
              }`}
            />
          </span>
          <span className="text-[12px] sm:text-[13px] font-semibold text-[#191F28] dark:text-[#F2F4F6]">
            {profile.badgeText}
          </span>
        </div>

        <span className="text-[12px] text-[#6B7684] dark:text-[#8B95A1] truncate max-w-[180px]">
          {profile.location}
        </span>
      </div>
    </section>
  );
}
