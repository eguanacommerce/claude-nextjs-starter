import Link from "next/link";

import { Container } from "@/components/common/container";
import { Logo } from "@/components/common/logo";
import { Separator } from "@/components/ui/separator";
import { footerNav } from "@/config/nav";
import { siteConfig } from "@/config/site";

// 마케팅 페이지 하단 푸터
export function SiteFooter() {
  return (
    <footer className="border-t">
      <Container className="py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3 lg:col-span-2">
            <Logo />
            <p className="max-w-sm text-sm text-muted-foreground">
              {siteConfig.description}
            </p>
          </div>
          {footerNav.map((group) => (
            <div key={group.title} className="space-y-3">
              <h3 className="text-sm font-semibold">{group.title}</h3>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Separator className="my-8" />
        <p className="text-center text-xs text-muted-foreground">
          © {siteConfig.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
