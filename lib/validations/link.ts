import { z } from "zod";

/**
 * URL 프로토콜 보정 헬퍼 함수
 * 사용자가 "youtube.com" 형태로 입력해도 "https://youtube.com"으로 변환
 */
export function normalizeUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed) || /^mailto:/i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

/**
 * Zod 기반 링크 추가/수정 입력 검증 스키마
 */
export const linkFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, { message: "링크 제목을 입력해 주세요." })
    .max(40, { message: "링크 제목은 최대 40자까지 입력할 수 있어요." }),
  url: z
    .string()
    .trim()
    .min(1, { message: "링크 주소를 입력해 주세요." })
    .max(500, { message: "URL이 너무 깁니다. 500자 이내로 입력해 주세요." })
    .transform((val) => normalizeUrl(val))
    .refine(
      (val) => {
        try {
          const parsed = new URL(val);
          // 최소한 도메인명과 점(.)이 포함되어 있는지 확인 (예: localhost 또는 naver.com)
          const hostname = parsed.hostname;
          return (
            hostname.length > 0 &&
            (hostname.includes(".") || hostname === "localhost") &&
            !hostname.startsWith(".") &&
            !hostname.endsWith(".")
          );
        } catch {
          return false;
        }
      },
      {
        message: "올바른 웹사이트 주소(URL)를 입력해 주세요. (예: example.com)",
      }
    ),
});

export type LinkFormValues = z.infer<typeof linkFormSchema>;
