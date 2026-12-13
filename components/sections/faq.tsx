import { Container } from "@/components/common/container";
import { SectionHeader } from "@/components/common/section-header";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { question: "새 shadcn/ui 컴포넌트는 어떻게 추가하나요?", answer: "npx shadcn@latest add <컴포넌트명> 명령으로 components/ui에 추가됩니다. 이 프로젝트는 Base UI 기반 스타일(base-nova)이므로 asChild 대신 render prop을 사용합니다." },
  { question: "사이트 이름과 메뉴는 어디서 바꾸나요?", answer: "config/site.ts에서 사이트 정보를, config/nav.ts에서 헤더·사이드바·푸터 메뉴를 수정하면 전체에 반영됩니다." },
  { question: "인증이나 데이터베이스는 포함되어 있나요?", answer: "아닙니다. 특정 서비스에 종속되지 않도록 UI·레이아웃만 제공합니다. lib/mock-data.ts의 예시 데이터를 실제 API로 교체하세요." },
  { question: "다크 모드 기본값을 바꿀 수 있나요?", answer: "components/providers/app-providers.tsx의 ThemeProvider defaultTheme 값을 light / dark / system 중 하나로 변경하면 됩니다." },
];

// 자주 묻는 질문 섹션
export function Faq() {
  return (
    <section id="faq" className="scroll-mt-16 py-20 sm:py-24">
      <Container className="max-w-3xl space-y-12">
        <SectionHeader eyebrow="FAQ" title="자주 묻는 질문" />
        <Accordion>
          {faqs.map((faq) => (
            <AccordionItem key={faq.question} value={faq.question}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  );
}
