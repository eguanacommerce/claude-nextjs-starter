"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { examplesNav } from "@/config/nav";
import { cn } from "@/lib/utils";

const items = [{ title: "전체", href: "/examples" }, ...examplesNav];

// 예제 페이지 상단 탭형 메뉴 (모바일에서는 가로 스크롤)
export function ExamplesNav() {
  const pathname = usePathname();

  return (
    <nav className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
      <ul className="flex w-max gap-1 rounded-lg bg-muted p-1">
        {items.map((item) => {
          const isActive = pathname === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "block rounded-md px-3 py-1.5 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground",
                  isActive && "bg-background text-foreground shadow-sm"
                )}
              >
                {item.title}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
