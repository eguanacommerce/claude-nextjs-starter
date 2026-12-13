import type { LucideIcon } from "lucide-react";

// 단일 내비게이션 항목
export interface NavItem {
  title: string;
  href: string;
  icon?: LucideIcon;
  // 목록 카드 등에 표시할 설명
  description?: string;
  // 외부 링크 여부 (새 탭으로 열림)
  external?: boolean;
  disabled?: boolean;
}

// 그룹으로 묶인 내비게이션 (사이드바 그룹, 푸터 컬럼 등)
export interface NavGroup {
  title: string;
  items: NavItem[];
}
