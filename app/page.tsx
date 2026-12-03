import type { Metadata } from "next";
import HomeClient from "./HomeClient";

export const metadata: Metadata = {
  title: {
    absolute: "마이링크 (MyLink) | 나만의 모든 링크를 한곳에",
  },
  description:
    "나만의 모든 링크를 한곳에 모아 관리하고 공유하세요. 프로필 커스터마이징부터 클릭 통계까지 간편하게 시작할 수 있습니다.",
  openGraph: {
    title: "마이링크 (MyLink) | 나만의 모든 링크를 한곳에",
    description:
      "나만의 모든 링크를 한곳에 모아 관리하고 공유하세요. 프로필 커스터마이징부터 클릭 통계까지 간편하게 시작할 수 있습니다.",
    type: "website",
  },
};

export default function Page() {
  return <HomeClient />;
}
