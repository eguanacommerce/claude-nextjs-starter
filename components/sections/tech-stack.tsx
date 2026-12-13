import { Container } from "@/components/common/container";
import { SectionHeader } from "@/components/common/section-header";
import { Badge } from "@/components/ui/badge";

interface TechGroup {
  category: string;
  items: string[];
}

const techStack: TechGroup[] = [
  { category: "프레임워크", items: ["Next.js 16", "React 19", "TypeScript"] },
  { category: "스타일 · UI", items: ["Tailwind CSS v4", "shadcn/ui", "Base UI", "lucide-react"] },
  { category: "폼 · 검증", items: ["React Hook Form", "Zod"] },
  { category: "유틸리티", items: ["next-themes", "sonner", "date-fns", "usehooks-ts"] },
];

// 사용 기술 스택 섹션
export function TechStack() {
  return (
    <section id="tech-stack" className="scroll-mt-16 bg-muted/40 py-20 sm:py-24">
      <Container className="space-y-12">
        <SectionHeader
          eyebrow="Tech Stack"
          title="검증된 기술 스택"
          description="바퀴를 재발명하지 않습니다. 커뮤니티에서 검증된 라이브러리만 사용합니다."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {techStack.map((group) => (
            <div key={group.category} className="space-y-3">
              <h3 className="text-sm font-semibold text-muted-foreground">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Badge key={item} variant="secondary">
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
