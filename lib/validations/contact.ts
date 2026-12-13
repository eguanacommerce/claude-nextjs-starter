import { z } from "zod";

// 문의 유형 (Select 항목과 스키마에서 공유)
export const inquiryTypes = [
  { value: "general", label: "일반 문의" },
  { value: "bug", label: "오류 신고" },
  { value: "partnership", label: "제휴 문의" },
] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "이름은 2자 이상 입력하세요."),
  email: z.email("올바른 이메일 형식이 아닙니다."),
  type: z.enum(["general", "bug", "partnership"], {
    error: "문의 유형을 선택하세요.",
  }),
  message: z
    .string()
    .trim()
    .min(10, "내용은 10자 이상 입력하세요.")
    .max(500, "내용은 500자 이하로 입력하세요."),
  // 필수 동의: true만 통과
  agree: z.boolean().refine((value) => value, "개인정보 수집에 동의해 주세요."),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
