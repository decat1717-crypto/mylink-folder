import { z } from "zod";

/**
 * URL 프로토콜 보정 헬퍼 함수
 * 사용자가 "youtube.com" 형태로 입력해도 "https://youtube.com"으로 변환
 */
export function normalizeUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

/**
 * 웹 주소(URL) 도메인 유효성 검증 헬퍼
 * - 공백 포함 불가
 * - http:// 또는 https:// 프로토콜만 허용
 * - 숫자(예: "1")가 IPv4("0.0.0.1")로 파싱되는 우회 차단
 * - 반드시 점(.)과 유효한 도메인(최소 2자 이상의 영문 TLD 또는 xn-- 퓨니코드) 형식 포함
 */
function isValidWebUrl(rawOrNormalized: string): boolean {
  const trimmed = rawOrNormalized.trim();
  if (!trimmed || /\s/.test(trimmed)) return false;

  // 프로토콜을 제외한 호스트 영역 추출 (숫자 1 -> 0.0.0.1 자동 변환 방지용 사전 체크)
  const withoutProtocol = trimmed.replace(/^https?:\/\//i, "");
  const rawHost = withoutProtocol.split(/[/?#:]/)[0];
  if (!rawHost || !rawHost.includes(".")) {
    return false;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return false;
    }

    const hostname = parsed.hostname;
    if (
      !hostname ||
      !hostname.includes(".") ||
      hostname.startsWith(".") ||
      hostname.endsWith(".") ||
      hostname.includes("..")
    ) {
      return false;
    }

    // 순수 IPv4 형태(예: 0.0.0.1, 1.2.3.4) 차단
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(hostname)) {
      return false;
    }

    const labels = hostname.split(".");
    if (labels.length < 2) return false;

    // 각 도메인 레이블 검증 (영문, 숫자, 하이픈 허용 / 시작·끝 하이픈 불가)
    const labelRegex = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$/;
    for (const label of labels) {
      if (!labelRegex.test(label)) {
        return false;
      }
    }

    // 최상위 도메인(TLD)은 최소 2글자 이상의 영문자 또는 퓨니코드(xn--)여야 함
    const tld = labels[labels.length - 1];
    if (!/^(?:[a-zA-Z]{2,}|xn--[a-zA-Z0-9-]+)$/.test(tld)) {
      return false;
    }

    return true;
  } catch {
    return false;
  }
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
    .refine(
      (val) => {
        // 공백이나 잘못된 스킴(mailto:, javascript: 등) 사전 차단
        if (/\s/.test(val)) return false;
        if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(val) && !/^https?:\/\//i.test(val)) {
          return false;
        }
        return isValidWebUrl(normalizeUrl(val));
      },
      {
        message: "점(.)과 도메인이 포함된 올바른 웹 주소를 입력해 주세요. (예: example.com)",
      }
    )
    .transform((val) => normalizeUrl(val)),
});

export type LinkFormValues = z.infer<typeof linkFormSchema>;
