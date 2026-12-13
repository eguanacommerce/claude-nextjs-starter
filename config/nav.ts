import {
  BarChart3,
  Blocks,
  FileText,
  LayoutDashboard,
  ListChecks,
  Settings,
  Table2,
  Users,
  Waypoints,
} from "lucide-react";

import { siteConfig } from "@/config/site";
import type { NavGroup, NavItem } from "@/types/nav";

// 마케팅(랜딩) 헤더 메뉴
export const mainNav: NavItem[] = [
  { title: "기능", href: "/#features" },
  { title: "기술 스택", href: "/#tech-stack" },
  { title: "FAQ", href: "/#faq" },
  { title: "예제", href: "/examples" },
  { title: "대시보드", href: "/dashboard" },
];

// 예제 페이지 목록 (예제 탭 메뉴 · 목록 카드에서 공유)
export const examplesNav: NavItem[] = [
  {
    title: "컴포넌트",
    href: "/examples/components",
    icon: Blocks,
    description: "버튼, 다이얼로그, 탭, 토스트 등 UI 컴포넌트 모음",
  },
  {
    title: "폼",
    href: "/examples/forms",
    icon: ListChecks,
    description: "React Hook Form + Zod 기반 로그인 · 문의 폼",
  },
  {
    title: "데이터 테이블",
    href: "/examples/data-table",
    icon: Table2,
    description: "검색, 상태 필터, 페이지네이션이 있는 목록",
  },
  {
    title: "상태 화면",
    href: "/examples/states",
    icon: Waypoints,
    description: "빈 상태, 로딩, 에러, 알림 패턴",
  },
];

// 대시보드 사이드바 메뉴
export const dashboardNav: NavGroup[] = [
  {
    title: "메인",
    items: [
      { title: "개요", href: "/dashboard", icon: LayoutDashboard },
      { title: "분석", href: "/dashboard/analytics", icon: BarChart3, disabled: true },
      { title: "사용자", href: "/dashboard/users", icon: Users, disabled: true },
      { title: "문서", href: "/dashboard/documents", icon: FileText, disabled: true },
    ],
  },
  {
    title: "계정",
    items: [{ title: "설정", href: "/dashboard/settings", icon: Settings }],
  },
];

// 푸터 링크 컬럼
export const footerNav: NavGroup[] = [
  {
    title: "제품",
    items: [
      { title: "기능", href: "/#features" },
      { title: "예제", href: "/examples" },
      { title: "대시보드", href: "/dashboard" },
    ],
  },
  {
    title: "리소스",
    items: [
      { title: "문서", href: siteConfig.links.docs, external: true },
      { title: "GitHub", href: siteConfig.links.github, external: true },
    ],
  },
];
