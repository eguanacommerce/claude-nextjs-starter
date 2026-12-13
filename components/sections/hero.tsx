import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import { Container } from "@/components/common/container";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

// 랜딩 최상단 히어로 섹션
export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* 배경 그라데이션 장식 */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 mx-auto h-80 max-w-3xl rounded-full bg-primary/10 blur-3xl"
      />
      <Container className="flex flex-col items-center gap-6 py-20 text-center sm:py-28 lg:py-32">
        <Badge variant="outline" className="gap-1.5">
          <Sparkles className="size-3" />
          Next.js 16 · React 19 · Tailwind v4
        </Badge>
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
          아이디어를 바로 제품으로,
          <br className="hidden sm:block" /> 모던 웹 스타터킷
        </h1>
        <p className="max-w-2xl text-base text-pretty text-muted-foreground sm:text-lg">
          {siteConfig.description}. 레이아웃, 테마, 폼, 대시보드까지 갖춰져
          있어 설정 없이 바로 기능 개발을 시작할 수 있습니다.
        </p>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link href="/dashboard" className={buttonVariants({ size: "lg" })}>
            대시보드 보기
            <ArrowRight data-icon="inline-end" />
          </Link>
          <a
            href={siteConfig.links.docs}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ size: "lg", variant: "outline" })}
          >
            문서 읽기
          </a>
        </div>
      </Container>
    </section>
  );
}
