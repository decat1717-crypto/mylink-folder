"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, BarChart3, Loader2, MousePointerClick, Plus, TrendingUp } from "lucide-react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

import { useAuth } from "@/lib/auth/AuthContext";
import { subscribeLinksFromFirestore } from "@/lib/firestore/links";
import { LinkItem, getChannelEmoji } from "@/types/link";
import { TopAppBar } from "@/components/TopAppBar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

const chartConfig = {
  clicks: {
    label: "클릭수",
    color: "#3182F6",
  },
} satisfies ChartConfig;

function truncateLabel(text: string, maxLength = 8): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength)}…`;
}

export default function StatsPage() {
  const router = useRouter();
  const { user, userProfile, loading: authLoading } = useAuth();

  const [links, setLinks] = useState<LinkItem[]>([]);
  const [isLoadingLinks, setIsLoadingLinks] = useState(true);

  // 비로그인 상태일 경우 메인 페이지(/)로 자동 리다이렉트
  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/");
    }
  }, [authLoading, user, router]);

  // 로그인 사용자의 링크 목록 실시간 구독
  useEffect(() => {
    if (authLoading || !user) return;

    setIsLoadingLinks(true);
    const unsubscribe = subscribeLinksFromFirestore(
      user.uid,
      (fetchedLinks) => {
        setLinks(fetchedLinks);
        setIsLoadingLinks(false);
      },
      (error) => {
        console.error("Failed to subscribe links for stats:", error);
        setIsLoadingLinks(false);
      }
    );

    return () => {
      unsubscribe();
    };
  }, [authLoading, user]);

  // 총 클릭수 계산
  const totalClicks = useMemo(() => {
    return links.reduce((sum, item) => sum + (item.clicks ?? 0), 0);
  }, [links]);

  // 차트용 데이터 (클릭수 내림차순 정렬)
  const chartData = useMemo(() => {
    return [...links]
      .sort((a, b) => (b.clicks ?? 0) - (a.clicks ?? 0))
      .map((item) => ({
        id: item.id,
        name: item.title || "제목 없음",
        shortName: truncateLabel(item.title || "제목 없음", 8),
        clicks: item.clicks ?? 0,
        emoji: item.emoji || getChannelEmoji(item),
      }));
  }, [links]);

  const topLink = chartData.length > 0 ? chartData[0] : null;

  // 인증 확인 중이거나 비로그인 상태(리다이렉트 대기 중)일 때 로딩 화면 표시
  if (authLoading || !user) {
    return (
      <div className="min-h-screen bg-[#F9FAFB] dark:bg-[#101012] flex flex-col items-center justify-center gap-3 px-4">
        <Loader2 className="w-7 h-7 text-[#3182F6] animate-spin" />
        <p className="text-[14px] font-medium text-[#6B7684] dark:text-[#8B95A1]">
          {authLoading ? "로그인 상태를 확인하고 있어요..." : "메인 페이지로 이동하고 있어요..."}
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F9FAFB] dark:bg-[#101012] text-[#191F28] dark:text-[#F2F4F6] flex flex-col transition-colors">
      <TopAppBar handle={userProfile?.handle} />

      <main className="flex-1 w-full max-w-[520px] mx-auto px-4 sm:px-5 pt-5 pb-16 space-y-4">
        {/* 상단 네비게이션 & 타이틀 */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white dark:bg-[#1B1D22] border border-[#E5E8EB] dark:border-[#2C3039] text-[#4E5968] dark:text-[#B0B8C1] hover:bg-[#F2F4F6] dark:hover:bg-[#252830] transition-colors"
              aria-label="홈으로 돌아가기"
              title="홈으로 돌아가기"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <h1 className="text-[20px] font-bold tracking-tight text-[#191F28] dark:text-[#F2F4F6] flex items-center gap-1.5">
                <BarChart3 className="w-5 h-5 text-[#3182F6]" />
                <span>링크 클릭 통계</span>
              </h1>
              <p className="text-[12px] text-[#8B95A1]">
                등록된 링크의 실시간 조회수 현황을 확인하세요
              </p>
            </div>
          </div>
        </div>

        {/* 총 클릭수 요약 카드 */}
        <Card className="rounded-[24px] border border-[#E5E8EB] dark:border-[#2C3039] ring-0 bg-white dark:bg-[#1B1D22] shadow-tds-1 py-5">
          <CardHeader className="px-5 pb-2">
            <div className="flex items-center justify-between">
              <CardDescription className="text-[13px] font-semibold text-[#6B7684] dark:text-[#8B95A1]">
                총 클릭수
              </CardDescription>
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#E8F3FF] dark:bg-[#3182F6]/18 text-[#3182F6] dark:text-[#60A5FA]">
                <MousePointerClick className="w-4 h-4" />
              </span>
            </div>
            <CardTitle className="text-[32px] font-extrabold tracking-tight text-[#191F28] dark:text-[#F2F4F6] tabular-nums">
              {isLoadingLinks ? (
                <span className="inline-block h-9 w-24 rounded-lg bg-[#F2F4F6] dark:bg-[#252830] animate-pulse align-middle" />
              ) : (
                <>
                  {totalClicks.toLocaleString("ko-KR")}
                  <span className="text-[16px] font-semibold text-[#6B7684] dark:text-[#8B95A1] ml-1">회</span>
                </>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="px-5 pt-1">
            <div className="flex items-center justify-between text-[12px] text-[#6B7684] dark:text-[#8B95A1] pt-3 border-t border-[#F2F4F6] dark:border-[#252830]">
              <span>등록된 링크 {links.length}개</span>
              {topLink && topLink.clicks > 0 && (
                <span className="inline-flex items-center gap-1 text-[#3182F6] font-semibold truncate max-w-[220px]">
                  <TrendingUp className="w-3.5 h-3.5 shrink-0" />
                  인기: {topLink.emoji} {topLink.name} ({topLink.clicks.toLocaleString("ko-KR")}회)
                </span>
              )}
            </div>
          </CardContent>
        </Card>

        {/* 링크별 클릭수 차트 카드 */}
        <Card className="rounded-[24px] border border-[#E5E8EB] dark:border-[#2C3039] ring-0 bg-white dark:bg-[#1B1D22] shadow-tds-1 py-5">
          <CardHeader className="px-5 pb-3">
            <CardTitle className="text-[16px] font-bold text-[#191F28] dark:text-[#F2F4F6]">
              링크별 클릭수
            </CardTitle>
            <CardDescription className="text-[12px] text-[#8B95A1]">
              각 링크를 클릭한 횟수를 한눈에 비교해보세요
            </CardDescription>
          </CardHeader>

          <CardContent className="px-4 sm:px-5">
            {isLoadingLinks ? (
              <div className="h-[240px] flex flex-col items-center justify-center gap-2 text-[#8B95A1]">
                <Loader2 className="w-6 h-6 animate-spin text-[#3182F6]" />
                <span className="text-[13px]">통계 데이터를 불러오는 중...</span>
              </div>
            ) : chartData.length === 0 ? (
              <div className="h-[220px] flex flex-col items-center justify-center text-center gap-3 px-4">
                <div className="w-12 h-12 rounded-2xl bg-[#F2F4F6] dark:bg-[#252830] flex items-center justify-center text-[#8B95A1]">
                  <BarChart3 className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[14px] font-semibold text-[#333D4B] dark:text-[#D1D6DB]">
                    아직 등록된 링크가 없어요
                  </p>
                  <p className="text-[12px] text-[#8B95A1] mt-0.5">
                    링크를 추가하면 클릭수 통계를 확인할 수 있습니다.
                  </p>
                </div>
                <Link href="/">
                  <Button
                    type="button"
                    size="s"
                    className="rounded-full bg-[#3182F6] hover:bg-[#1b64da] text-white text-[13px] font-semibold px-4 h-9 gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    링크 추가하러 가기
                  </Button>
                </Link>
              </div>
            ) : (
              <ChartContainer config={chartConfig} className="min-h-[240px] w-full aspect-auto h-[260px]">
                <BarChart
                  accessibilityLayer
                  data={chartData}
                  margin={{ top: 12, right: 12, left: -12, bottom: 4 }}
                >
                  <CartesianGrid vertical={false} stroke="var(--border)" />
                  <XAxis
                    dataKey="shortName"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tick={{ fill: "#8B95A1", fontSize: 11 }}
                  />
                  <YAxis
                    allowDecimals={false}
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tick={{ fill: "#8B95A1", fontSize: 11 }}
                  />
                  <ChartTooltip
                    cursor={{ fill: "var(--muted)", opacity: 0.5 }}
                    content={
                      <ChartTooltipContent
                        labelFormatter={(_, payload) => {
                          const item = payload?.[0]?.payload;
                          return item ? `${item.emoji} ${item.name}` : "";
                        }}
                      />
                    }
                  />
                  <Bar
                    dataKey="clicks"
                    fill="var(--color-clicks)"
                    radius={[8, 8, 0, 0]}
                    maxBarSize={44}
                  />
                </BarChart>
              </ChartContainer>
            )}
          </CardContent>
        </Card>

        {/* 링크별 상세 클릭수 리스트 */}
        {!isLoadingLinks && chartData.length > 0 && (
          <Card className="rounded-[24px] border border-[#E5E8EB] dark:border-[#2C3039] ring-0 bg-white dark:bg-[#1B1D22] shadow-tds-1 py-4">
            <CardHeader className="px-5 pb-2">
              <CardTitle className="text-[15px] font-bold text-[#191F28] dark:text-[#F2F4F6]">
                상세 순위
              </CardTitle>
            </CardHeader>
            <CardContent className="px-5">
              <ul className="divide-y divide-[#F2F4F6] dark:divide-[#252830]">
                {chartData.map((item, idx) => (
                  <li
                    key={item.id}
                    className="py-2.5 flex items-center justify-between gap-3 text-[13px]"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-5 text-center font-bold text-[#8B95A1] tabular-nums shrink-0">
                        {idx + 1}
                      </span>
                      <span className="text-[16px] shrink-0">{item.emoji}</span>
                      <span className="font-medium text-[#191F28] dark:text-[#F2F4F6] truncate">
                        {item.name}
                      </span>
                    </div>
                    <span className="font-bold text-[#3182F6] dark:text-[#60A5FA] tabular-nums shrink-0">
                      {item.clicks.toLocaleString("ko-KR")}회
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
