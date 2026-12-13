// 사이트 전역 정보 — 새 프로젝트 시작 시 이 파일부터 수정하세요.
export const siteConfig = {
  name: "Starter Kit",
  description:
    "Next.js, TypeScript, Tailwind CSS, shadcn/ui로 만든 모던 웹 스타터킷",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  links: {
    github: "https://github.com",
    docs: "https://nextjs.org/docs",
  },
} as const;

export type SiteConfig = typeof siteConfig;
