"use client";

import React from "react";
import { Cloud, Link2, Sparkles, QrCode } from "lucide-react";

export function LoginPromptCard() {
  return (
    <div className="bg-white dark:bg-[#1B1D22] rounded-[24px] border border-[#E5E8EB] dark:border-[#2C3039] p-6 sm:p-7 shadow-xs">
      {/* 안내 뱃지 및 헤더 */}
      <div className="flex items-center gap-2 mb-3">
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E8F3FF] dark:bg-[#3182F6]/18 text-[#3182F6] dark:text-[#60A5FA] font-semibold text-[12px]">
          <Sparkles className="w-3.5 h-3.5" />
          로그인 후 이용 가능
        </span>
      </div>

      <h2 className="text-[20px] sm:text-[22px] font-bold text-[#191F28] dark:text-[#F2F4F6] tracking-tight leading-snug">
        Google 계정으로 로그인하고<br />
        나만의 링크트리를 완성해보세요
      </h2>

      <p className="mt-2.5 text-[14px] text-[#4E5968] dark:text-[#B0B8C1] leading-relaxed">
        흩어져 있던 내 SNS, 블로그, 포트폴리오를 단 하나의 링크로 모을 수 있어요.
        오른쪽 위 <strong className="font-semibold text-[#191F28] dark:text-[#F2F4F6]">Google 로그인</strong> 버튼을 눌러 간편하게 시작해 보세요.
      </p>

      {/* 로그인 후 사용 가능한 기능 리스트 */}
      <div className="mt-6 space-y-3">
        <div className="flex items-start gap-3 p-3.5 rounded-[16px] bg-[#F9FAFB] dark:bg-[#101012] border border-[#F2F4F6] dark:border-[#2C3039]">
          <div className="w-8 h-8 rounded-[10px] bg-[#E8F3FF] dark:bg-[#3182F6]/18 flex items-center justify-center text-[#3182F6] dark:text-[#60A5FA] shrink-0">
            <Cloud className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-[14px] font-semibold text-[#191F28] dark:text-[#F2F4F6]">
              안전한 클라우드 자동 저장
            </h3>
            <p className="text-[12px] text-[#6B7684] dark:text-[#8B95A1] mt-0.5 leading-normal">
              내 계정에 안전하게 저장되어 어느 기기에서 접속해도 내 링크를 그대로 불러올 수 있어요.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3.5 rounded-[16px] bg-[#F9FAFB] dark:bg-[#101012] border border-[#F2F4F6] dark:border-[#2C3039]">
          <div className="w-8 h-8 rounded-[10px] bg-[#E8F8F0] dark:bg-[#1a7f4b]/20 flex items-center justify-center text-[#1a7f4b] dark:text-[#34D399] shrink-0">
            <Link2 className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-[14px] font-semibold text-[#191F28] dark:text-[#F2F4F6]">
              자유로운 링크 추가 및 실시간 수정
            </h3>
            <p className="text-[12px] text-[#6B7684] dark:text-[#8B95A1] mt-0.5 leading-normal">
              제목, 설명, URL 입력만으로 카드 형태의 버튼을 간편하게 생성하고 편집할 수 있어요.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3.5 rounded-[16px] bg-[#F9FAFB] dark:bg-[#101012] border border-[#F2F4F6] dark:border-[#2C3039]">
          <div className="w-8 h-8 rounded-[10px] bg-[#FFF0E6] dark:bg-[#FF6B00]/18 flex items-center justify-center text-[#FF6B00] dark:text-[#FB923C] shrink-0">
            <QrCode className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-[14px] font-semibold text-[#191F28] dark:text-[#F2F4F6]">
              QR 코드 &amp; URL 원클릭 공유
            </h3>
            <p className="text-[12px] text-[#6B7684] dark:text-[#8B95A1] mt-0.5 leading-normal">
              완성된 내 페이지를 인스타그램, 명함, 이메일 서명 등에 즉시 공유할 수 있어요.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
