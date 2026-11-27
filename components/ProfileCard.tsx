"use client";

import React, { useState } from "react";
import { ProfileData } from "@/types/link";
import { Badge } from "@/components/ui/badge";

interface ProfileCardProps {
  profile: ProfileData;
  isLoggedIn?: boolean;
}

export function ProfileCard({
  profile,
  isLoggedIn = false,
}: ProfileCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="bg-white rounded-[24px] border border-[#E5E8EB] p-5 sm:p-6 shadow-xs transition-all">
      <div className="flex items-start gap-4">
        {/* 아바타 (64px rounded-full) */}
        <div className="relative w-16 h-16 rounded-full overflow-hidden bg-[#E8F3FF] border-2 border-[#D1E6FF] flex items-center justify-center text-[#3182F6] text-xl font-bold shrink-0 shadow-2xs">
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
            <h1 className="text-[20px] sm:text-[22px] font-bold text-[#191F28] tracking-tight truncate">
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
                className="font-medium text-[11px] px-2 py-0.5 rounded-[6px] bg-[#F2F4F6] text-[#6B7684]"
              >
                게스트
              </Badge>
            )}
          </div>

          <p className="mt-1 text-[13px] sm:text-[14px] font-semibold text-[#191F28] leading-snug">
            {profile.tagline}
          </p>
          <p className="mt-1 text-[12px] sm:text-[13px] text-[#4E5968] leading-relaxed">
            {profile.bio}
          </p>
        </div>
      </div>

      {/* 활동 상태 바 */}
      <div className="mt-4 pt-3.5 border-t border-[#F2F4F6] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span
              className={`animate-ping absolute inline-flex h-full w-full rounded-full ${
                isLoggedIn ? "bg-[#1a7f4b]" : "bg-[#8B95A1]"
              } opacity-75`}
            />
            <span
              className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                isLoggedIn ? "bg-[#1a7f4b]" : "bg-[#8B95A1]"
              }`}
            />
          </span>
          <span className="text-[12px] sm:text-[13px] font-semibold text-[#191F28]">
            {profile.badgeText}
          </span>
        </div>

        <span className="text-[12px] text-[#6B7684] truncate max-w-[180px]">
          {profile.location}
        </span>
      </div>
    </section>
  );
}
