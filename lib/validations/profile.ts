import { z } from "zod";

// 언어 선택 옵션 (Select 항목과 스키마에서 공유)
export const languageOptions = [
  { value: "ko", label: "한국어" },
  { value: "en", label: "English" },
  { value: "ja", label: "日本語" },
] as const;

// 프로필 설정 폼 검증 스키마
export const profileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "이름은 2자 이상 입력하세요.")
    .max(30, "이름은 30자 이하로 입력하세요."),
  email: z.email("올바른 이메일 형식이 아닙니다."),
  language: z.enum(["ko", "en", "ja"], { error: "언어를 선택하세요." }),
  bio: z.string().max(160, "소개는 160자 이하로 입력하세요."),
  marketingEmails: z.boolean(),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;
