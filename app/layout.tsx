import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/auth/AuthContext";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  metadataBase: new URL("https://mylink-folder-sigma.vercel.app"),
  title: {
    default: "마이링크 (MyLink) | 나만의 모든 링크를 한곳에",
    template: "%s | 마이링크 (MyLink)",
  },
  description: "작은 일상과 생각들을 기록해요. 모든 링크를 한 곳에서 안전하고 편리하게 관리하세요.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <AuthProvider>{children}</AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
