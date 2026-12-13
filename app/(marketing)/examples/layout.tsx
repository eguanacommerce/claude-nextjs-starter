import type { Metadata } from "next";

import { Container } from "@/components/common/container";
import { PageHeader } from "@/components/common/page-header";
import { ExamplesNav } from "@/components/examples/examples-nav";

export const metadata: Metadata = {
  title: {
    default: "예제",
    template: "%s 예제",
  },
};

// 예제 페이지 공통 레이아웃: 제목 + 탭 메뉴 + 본문
export default function ExamplesLayout({ children }: LayoutProps<"/examples">) {
  return (
    <Container className="space-y-6 py-10">
      <PageHeader
        title="예제"
        description="복사해서 바로 쓸 수 있는 컴포넌트와 화면 패턴입니다."
      />
      <ExamplesNav />
      {children}
    </Container>
  );
}
