import { Cta } from "@/components/sections/cta";
import { Faq } from "@/components/sections/faq";
import { Features } from "@/components/sections/features";
import { Hero } from "@/components/sections/hero";
import { TechStack } from "@/components/sections/tech-stack";

// 랜딩 페이지 — 섹션 컴포넌트를 조합
export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <TechStack />
      <Faq />
      <Cta />
    </>
  );
}
