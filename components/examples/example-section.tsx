import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface ExampleSectionProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  // 데모 영역 레이아웃 커스터마이징
  contentClassName?: string;
}

// 예제 하나를 감싸는 카드 블록
export function ExampleSection({
  title,
  description,
  children,
  contentClassName,
}: ExampleSectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent className={cn("flex flex-wrap items-center gap-3", contentClassName)}>
        {children}
      </CardContent>
    </Card>
  );
}
