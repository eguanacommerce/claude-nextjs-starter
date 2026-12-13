import Link from "next/link";

import type { NavItem } from "@/types/nav";
import { cn } from "@/lib/utils";

interface MainNavProps {
  items: NavItem[];
  className?: string;
}

// 데스크톱 헤더 가로 메뉴
export function MainNav({ items, className }: MainNavProps) {
  return (
    <nav className={cn("hidden items-center gap-6 md:flex", className)}>
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          target={item.external ? "_blank" : undefined}
          rel={item.external ? "noopener noreferrer" : undefined}
          className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          {item.title}
        </Link>
      ))}
    </nav>
  );
}
