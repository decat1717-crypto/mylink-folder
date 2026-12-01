import { z } from "zod";

/**
 * 프로필 수정 폼 입력 유효성 검사 스키마
 */
export const profileFormSchema = z.object({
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
