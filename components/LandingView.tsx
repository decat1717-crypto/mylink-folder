"use client";

import React from "react";
import {
  Sparkles,
  Cloud,
  QrCode,
  BarChart3,
  Wand2,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/lib/auth/AuthContext";

interface LandingViewProps {
  onLoginSuccess?: () => void;
}

const PREVIEW_LINKS = [
  {
    emoji: "📸",
    title: "인스타그램",
    description: "일상과 작업 비하인드를 공유해요",
    category: "소셜",
  },
  {
    emoji: "📝",
    title: "브런치 스토리",
    description: "프로덕트 디자인 회고록 아카이브",
    category: "블로그",
  },
  {
    emoji: "💼",
    title: "노션 포트폴리오",
    description: "주요 프로젝트와 작업물을 모아뒀어요",
    category: "포트폴리오",
  },
];

const FEATURES = [
  {
    icon: Wand2,
    iconBg: "bg-[#E8F3FF] dark:bg-[#3182F6]/18",
    iconColor: "text-[#3182F6] dark:text-[#60A5FA]",
    title: "URL만 넣으면 자동 완성",
    description:
      "유튜브, 인스타, 깃허브 등 주소만 입력하면 어울리는 이모지와 카테고리를 알아서 추천해 드려요.",
  },
  {
    icon: Cloud,
    iconBg: "bg-[#E8F8F0] dark:bg-[#1a7f4b]/20",
    iconColor: "text-[#1a7f4b] dark:text-[#34D399]",
    title: "어디서나 실시간 동기화",
    description:
      "내 계정에 안전하게 저장되어 PC에서 수정하고 모바일에서 바로 확인·관리할 수 있어요.",
  },
  {
    icon: QrCode,
    iconBg: "bg-[#FFF0E6] dark:bg-[#FF6B00]/18",
    iconColor: "text-[#FF6B00] dark:text-[#FB923C]",
    title: "QR 코드 & 원클릭 공유",
    description:
      "나만의 전용 페이지 주소와 QR 코드를 즉시 생성해 SNS 프로필이나 명함에 바로 담아보세요.",
  },
  {
    icon: BarChart3,
    iconBg: "bg-[#F3E8FF] dark:bg-[#7C3AED]/20",
    iconColor: "text-[#7C3AED] dark:text-[#A78BFA]",
    title: "한눈에 보는 클릭 통계",
    description:
      "방문자들이 어떤 링크를 가장 많이 눌렀는지 통계 화면에서 한눈에 확인할 수 있어요.",
  },
];

const STEPS = [
  {
    step: "01",
    title: "3초 만에 간편 로그인",
    description:
      "번거로운 회원가입 없이 상단 Google 로그인 한 번으로 나만의 공간이 바로 열려요.",
  },
  {
    step: "02",
    title: "내 링크 차곡차곡 등록",
    description:
      "SNS, 블로그, 포트폴리오 URL을 넣으면 토스 스타일의 깔끔한 카드가 자동으로 만들어져요.",
  },
  {
    step: "03",
    title: "주소 복사 & QR로 공유",
    description:
      "완성된 내 페이지를 인스타그램 바이오, 명함, 이메일 서명 어디든 자유롭게 공유하세요.",
  },
];

export function LandingView({ onLoginSuccess }: LandingViewProps) {
  const { loginWithGoogle, isLoggingIn } = useAuth();

  const handleStartClick = async () => {
    try {
      await loginWithGoogle();
      if (onLoginSuccess) onLoginSuccess();
    } catch (e) {
      console.error(e);
    }
  };

  const scrollToHowItWorks = () => {
    const el = document.getElementById("how-it-works");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="space-y-8 sm:space-y-12">
      {/* 1. 히어로 섹션 (모바일 1열 / 데스크톱 2열) */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center pt-1 sm:pt-3">
        {/* 좌측 카피 영역 */}
        <div className="md:col-span-7 space-y-4 sm:space-y-5 text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8F3FF] dark:bg-[#3182F6]/18 text-[#3182F6] dark:text-[#60A5FA] font-semibold text-[12px] sm:text-[13px]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>내 모든 링크를 단 한 곳에</span>
          </div>

          <h1 className="text-[28px] sm:text-[34px] lg:text-[38px] font-bold text-[#191F28] dark:text-[#F2F4F6] tracking-tight leading-[1.28]">
            여기저기 흩어진 내 링크,
            <br />
            <span className="text-[#3182F6]">이제 딱 하나로</span> 정리해요
          </h1>

          <p className="text-[15px] sm:text-[16px] text-[#4E5968] dark:text-[#B0B8C1] leading-relaxed max-w-[460px]">
            인스타그램, 유튜브, 블로그, 포트폴리오까지. 복잡한 꾸미기 없이
            주소만 입력하면 보기 좋은 나만의 프로필 페이지가 뚝딱 완성돼요.
          </p>

          {/* 보조 액션 (중복 로그인 버튼 대신 흐름 안내 + 상단 로그인 힌트) */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button
              type="button"
              variant="tdsLightBlue"
              size="m"
              onClick={scrollToHowItWorks}
              className="rounded-full px-4"
            >
              <span>어떻게 쓰나요?</span>
              <ChevronDown className="w-4 h-4" />
            </Button>
            <span className="text-[13px] text-[#6B7684] dark:text-[#8B95A1] font-medium">
              오른쪽 위{" "}
              <strong className="text-[#191F28] dark:text-[#F2F4F6] font-semibold">
                Google 로그인
              </strong>
              으로 바로 시작할 수 있어요
            </span>
          </div>

          {/* 핵심 신뢰 포인트 */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 text-[12px] sm:text-[13px] text-[#6B7684] dark:text-[#8B95A1] font-medium">
            {["평생 무료 시작", "클라우드 자동 저장", "QR 코드 즉시 생성"].map(
              (item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#3182F6] shrink-0" />
                  <span>{item}</span>
                </span>
              )
            )}
          </div>
        </div>

        {/* 우측 미리보기 카드 목업 */}
        <div className="md:col-span-5">
          <div className="bg-white dark:bg-[#1B1D22] rounded-[24px] border border-[#E5E8EB] dark:border-[#2C3039] p-4 sm:p-5 shadow-sm relative">
            <div className="flex items-center justify-between mb-3.5">
              <span className="text-[11px] font-semibold text-[#6B7684] dark:text-[#B0B8C1] bg-[#F2F4F6] dark:bg-[#252830] px-2.5 py-0.5 rounded-full">
                완성 예시 미리보기
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1a7f4b] dark:text-[#34D399]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1a7f4b] dark:bg-[#34D399]" />
                실시간 공유 중
              </span>
            </div>

            {/* 미니 프로필 */}
            <div className="flex items-center gap-3 pb-3.5 border-b border-[#F2F4F6] dark:border-[#252830]">
              <div className="w-11 h-11 rounded-full bg-[#E8F3FF] dark:bg-[#3182F6]/20 border border-[#D1E6FF] dark:border-[#3182F6]/30 flex items-center justify-center text-[#3182F6] font-bold text-[16px] shrink-0">
                M
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <p className="text-[15px] font-bold text-[#191F28] dark:text-[#F2F4F6] truncate">
                    김마이
                  </p>
                  <Badge
                    variant="tossBlue"
                    className="text-[10px] px-1.5 py-0 rounded-[5px] font-semibold"
                  >
                    크리에이터
                  </Badge>
                </div>
                <p className="text-[12px] text-[#6B7684] dark:text-[#8B95A1] truncate mt-0.5">
                  작은 일상과 작업물을 기록해요
                </p>
              </div>
            </div>

            {/* 미니 링크 카드 리스트 */}
            <div className="mt-3.5 space-y-2.5">
              {PREVIEW_LINKS.map((link) => (
                <div
                  key={link.title}
                  className="flex items-center justify-between gap-2.5 p-3 rounded-[16px] bg-[#F9FAFB] dark:bg-[#101012] border border-[#F2F4F6] dark:border-[#2C3039] hover:border-[#D1E6FF] dark:hover:border-[#3182F6]/40 hover:bg-[#F4F8FF] dark:hover:bg-[#3182F6]/10 transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-8 h-8 rounded-[10px] bg-white dark:bg-[#1B1D22] border border-[#E5E8EB] dark:border-[#2C3039] flex items-center justify-center text-[15px] shrink-0">
                      {link.emoji}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <p className="text-[13px] font-semibold text-[#191F28] dark:text-[#F2F4F6] truncate">
                          {link.title}
                        </p>
                        <span className="text-[10px] font-medium text-[#6B7684] dark:text-[#B0B8C1] bg-white dark:bg-[#1B1D22] px-1.5 py-0.5 rounded-[5px] border border-[#E5E8EB] dark:border-[#2C3039] shrink-0">
                          {link.category}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#6B7684] dark:text-[#8B95A1] truncate mt-0.5">
                        {link.description}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#8B95A1] shrink-0" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. 주요 기능 안내 카드 */}
      <section className="space-y-4">
        <div className="px-1 space-y-1">
          <p className="text-[12px] sm:text-[13px] font-bold text-[#3182F6]">
            주요 기능
          </p>
          <h2 className="text-[20px] sm:text-[24px] font-bold text-[#191F28] dark:text-[#F2F4F6] tracking-tight">
            복잡한 건 빼고, 꼭 필요한 기능만 담았어요
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="bg-white dark:bg-[#1B1D22] rounded-[20px] border border-[#E5E8EB] dark:border-[#2C3039] p-5 shadow-2xs hover:shadow-xs transition-shadow flex items-start gap-3.5"
              >
                <div
                  className={`w-10 h-10 rounded-[12px] ${feature.iconBg} ${feature.iconColor} flex items-center justify-center shrink-0`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-[15px] sm:text-[16px] font-bold text-[#191F28] dark:text-[#F2F4F6]">
                    {feature.title}
                  </h3>
                  <p className="text-[13px] text-[#4E5968] dark:text-[#B0B8C1] mt-1 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. 간단한 3단계 사용 흐름 */}
      <section id="how-it-works" className="space-y-4 scroll-mt-20">
        <div className="px-1 space-y-1">
          <p className="text-[12px] sm:text-[13px] font-bold text-[#3182F6]">
            이용 방법
          </p>
          <h2 className="text-[20px] sm:text-[24px] font-bold text-[#191F28] dark:text-[#F2F4F6] tracking-tight">
            딱 3단계면 나만의 링크 페이지가 완성돼요
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4">
          {STEPS.map((item) => (
            <div
              key={item.step}
              className="bg-white dark:bg-[#1B1D22] rounded-[20px] border border-[#E5E8EB] dark:border-[#2C3039] p-5 shadow-2xs flex flex-col justify-between space-y-3"
            >
              <div className="space-y-2.5">
                <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full bg-[#E8F3FF] dark:bg-[#3182F6]/18 text-[#3182F6] dark:text-[#60A5FA] text-[12px] font-bold">
                  STEP {item.step}
                </span>
                <h3 className="text-[16px] font-bold text-[#191F28] dark:text-[#F2F4F6]">
                  {item.title}
                </h3>
                <p className="text-[13px] text-[#4E5968] dark:text-[#B0B8C1] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. 시작하기 CTA 영역 (단일 메인 CTA로 깔끔하게 유지) */}
      <section className="bg-white dark:bg-[#1B1D22] rounded-[24px] border border-[#E5E8EB] dark:border-[#2C3039] p-6 sm:p-8 text-center shadow-xs space-y-4">
        <div className="space-y-2 max-w-[460px] mx-auto">
          <h2 className="text-[20px] sm:text-[24px] font-bold text-[#191F28] dark:text-[#F2F4F6] tracking-tight leading-snug">
            내 모든 링크, 오늘부터
            <br className="sm:hidden" /> 한곳에서 관리해 보세요
          </h2>
          <p className="text-[13px] sm:text-[14px] text-[#4E5968] dark:text-[#B0B8C1] leading-relaxed">
            링크를 몇 개만 올려도 제법 근사한 프로필이 완성될 거예요.
          </p>
        </div>

        <div className="pt-1 flex flex-col items-center gap-2.5">
          <Button
            type="button"
            variant="tdsPrimary"
            size="l"
            onClick={handleStartClick}
            disabled={isLoggingIn}
            className="w-full sm:w-auto px-7 rounded-[14px]"
          >
            {isLoggingIn ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>로그인 중...</span>
              </>
            ) : (
              <>
                <span>지금 바로 시작하기</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </Button>
          <p className="text-[12px] text-[#8B95A1]">
            상단 Google 로그인과 동일하게 안전하고 무료로 시작해요
          </p>
        </div>
      </section>
    </div>
  );
}
