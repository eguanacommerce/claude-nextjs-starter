"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Logo } from "@/components/common/logo";
import { Badge } from "@/components/ui/badge";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { dashboardNav } from "@/config/nav";

// 대시보드 좌측 사이드바 (데스크톱: 접기 가능 / 모바일: Sheet)
export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="h-14 justify-center border-b">
        <Logo
          href="/dashboard"
          className="px-1 group-data-[collapsible=icon]:px-0"
        />
      </SidebarHeader>
      <SidebarContent>
        {dashboardNav.map((group) => (
          <SidebarGroup key={group.title}>
            <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <SidebarMenuItem key={item.href}>
                      {item.disabled ? (
                        // 아직 구현되지 않은 메뉴는 비활성 표시
                        <SidebarMenuButton disabled tooltip={item.title}>
                          {Icon && <Icon />}
                          <span>{item.title}</span>
                          <Badge variant="outline" className="ml-auto">
                            예정
                          </Badge>
                        </SidebarMenuButton>
                      ) : (
                        <SidebarMenuButton
                          isActive={pathname === item.href}
                          tooltip={item.title}
                          render={<Link href={item.href} />}
                        >
                          {Icon && <Icon />}
                          <span>{item.title}</span>
                        </SidebarMenuButton>
                      )}
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter>
        <p className="px-2 text-xs text-muted-foreground group-data-[collapsible=icon]:hidden">
          v0.1.0
        </p>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
