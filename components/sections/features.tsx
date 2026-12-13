import {
  LayoutTemplate,
  MoonStar,
  ShieldCheck,
  Smartphone,
  Component,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Container } from "@/components/common/container";
import { SectionHeader } from "@/components/common/section-header";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const features: Feature[] = [
  { icon: LayoutTemplate, title: "레이아웃 내장", description: "랜딩(헤더/푸터)과 대시보드(사이드바/상단바) 레이아웃이 Route Group으로 분리되어 있습니다." },
  { icon: Component, title: "계층형 컴포넌트", description: "ui → common → layout → sections 계층으로 재사용성과 유지보수성을 높였습니다." },
  { icon: MoonStar, title: "다크 모드", description: "next-themes 기반 라이트/다크/시스템 테마 전환을 지원합니다." },
  { icon: Smartphone, title: "반응형 디자인", description: "모바일 우선으로 설계되어 모든 화면 크기에서 자연스럽게 동작합니다." },
  { icon: ShieldCheck, title: "타입 안전한 폼", description: "React Hook Form + Zod로 입력 검증과 에러 메시지를 일관되게 처리합니다." },
  { icon: Zap, title: "최신 Next.js", description: "App Router, Cache Components, Server Components를 기본으로 사용합니다." },
];

// 주요 기능 소개 섹션
export function Features() {
  return (
    <section id="features" className="scroll-mt-16 py-20 sm:py-24">
      <Container className="space-y-12">
        <SectionHeader
          eyebrow="Features"
          title="바로 쓸 수 있는 기능들"
          description="반복되는 초기 설정은 끝났습니다. 비즈니스 로직에만 집중하세요."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <Card key={title} className="transition-shadow hover:shadow-md">
              <CardHeader>
                <span className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </span>
                <CardTitle>{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
