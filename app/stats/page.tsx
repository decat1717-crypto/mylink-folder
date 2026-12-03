import type { Metadata } from "next";
import StatsClient from "./StatsClient";

export const metadata: Metadata = {
  title: "링크 클릭 통계",
  description: "등록한 링크들의 실시간 클릭수와 조회 현황을 한눈에 확인하세요.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function StatsPage() {
  return <StatsClient />;
}
