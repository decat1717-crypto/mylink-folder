import { z } from "zod";

/**
 * 프로필 수정 폼 입력 유효성 검사 스키마
 */
export const profileFormSchema = z.object({
  displayName: z
    .string()
    .trim()
    .min(2, { message: "닉네임은 최소 2자 이상 입력해 주세요." })
    .max(20, { message: "닉네임은 최대 20자까지 입력할 수 있어요." })
    .regex(/^[a-zA-Z0-9가-힣ㄱ-ㅎㅏ-ㅣ\s._-]+$/, {
      message: "닉네임에는 한글, 영문, 숫자 및 특수문자(._-)만 사용할 수 있어요.",
    }),
  tagline: z
    .string()
    .max(60, { message: "한 줄 소개는 최대 60자까지 입력할 수 있어요." })
    .optional()
    .or(z.literal("")),
  bio: z
    .string()
    .max(200, { message: "상세 소개는 최대 200자까지 입력할 수 있어요." })
    .optional()
    .or(z.literal("")),
});

export type ProfileFormValues = z.infer<typeof profileFormSchema>;
