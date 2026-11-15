import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "김다은 (@creative_daeun) | 마이링크",
  description: "작은 일상과 생각들을 기록해요. 김다은 크리에이터의 모든 링크를 한 곳에서 만나보세요.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
