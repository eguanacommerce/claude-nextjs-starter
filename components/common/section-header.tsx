import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface SectionHeaderProps extends Omit<React.ComponentProps<"div">, "title"> {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
}

// 랜딩 섹션 공통 제목 블록 (가운데 정렬)
export function SectionHeader({
  eyebrow,
  title,
  description,
  className,
  ...props
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mx-auto flex max-w-2xl flex-col items-center gap-3 text-center",
        className
      )}
      {...props}
    >
      {eyebrow && <Badge variant="secondary">{eyebrow}</Badge>}
      <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="text-base text-pretty text-muted-foreground sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
