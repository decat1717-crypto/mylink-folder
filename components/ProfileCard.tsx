import React from "react";
import { ProfileData } from "@/types/link";
import { Badge } from "@/components/ui/badge";

interface ProfileCardProps {
  profile: ProfileData;
}

export function ProfileCard({ profile }: ProfileCardProps) {
  return (
    <section className="bg-white rounded-[24px] border border-[#E5E8EB] p-6 shadow-xs">
      <div className="flex items-start gap-4">
        {/* 아바타 (64px rounded-full) */}
        <div className="relative w-16 h-16 rounded-full overflow-hidden bg-[#E8F3FF] border-2 border-[#D1E6FF] flex items-center justify-center text-[#3182F6] text-xl font-bold shrink-0">
          {profile.avatarUrl ? (
            <img
              src={profile.avatarUrl}
              alt={profile.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <span>{profile.name[0]}</span>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-[22px] font-bold text-[#191F28] tracking-tight">
              {profile.name}
            </h1>
            <Badge variant="tossBlue" className="font-semibold text-[12px] px-2 py-0.5 rounded-[6px]">
              크리에이터
            </Badge>
          </div>
          <p className="mt-1 text-[14px] font-semibold text-[#191F28] leading-snug">
            {profile.tagline}
          </p>
          <p className="mt-1 text-[13px] text-[#4E5968] leading-relaxed">
            {profile.bio}
          </p>
        </div>
      </div>

      {/* 활동 상태 뱃지 */}
      <div className="mt-5 p-3.5 bg-[#F9FAFB] rounded-[16px] border border-[#E5E8EB] flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1a7f4b] opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#1a7f4b]" />
          </span>
          <span className="text-[13px] font-semibold text-[#191F28]">
            {profile.badgeText}
          </span>
        </div>
        <span className="text-[12px] text-[#6B7684]">{profile.location}</span>
      </div>
    </section>
  );
}
