import Link from "next/link";
import { Layers } from "lucide-react";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface LogoProps {
  href?: string;
  className?: string;
  // 아이콘만 표시 (접힌 사이드바 등)
  iconOnly?: boolean;
}

// 사이트 로고 — 아이콘/이름은 config/site.ts에서 관리
export function Logo({ href = "/", className, iconOnly = false }: LogoProps) {
  return (
    <Link
      href={href}
      className={cn("flex items-center gap-2 font-semibold", className)}
    >
      <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
        <Layers className="size-4" />
      </span>
      {!iconOnly && <span className="truncate">{siteConfig.name}</span>}
    </Link>
  );
}
