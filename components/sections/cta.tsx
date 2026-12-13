import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/common/container";
import { buttonVariants } from "@/components/ui/button";

// 하단 행동 유도(CTA) 섹션
export function Cta() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="flex flex-col items-center gap-6 rounded-2xl bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12">
          <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            지금 바로 개발을 시작하세요
          </h2>
          <p className="max-w-xl text-pretty text-primary-foreground/80">
            레이아웃과 컴포넌트는 준비되어 있습니다. 여러분의 아이디어만
            더하면 됩니다.
          </p>
          <Link
            href="/dashboard"
            className={buttonVariants({ size: "lg", variant: "secondary" })}
          >
            대시보드로 이동
            <ArrowRight data-icon="inline-end" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
