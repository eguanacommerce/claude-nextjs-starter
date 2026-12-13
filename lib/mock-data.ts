import { Activity, CreditCard, DollarSign, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

// ⚠️ 예시 데이터 — 실제 API/DB 연동 시 교체하세요.

export interface CurrentUser {
  name: string;
  email: string;
  avatar?: string;
}

export const currentUser: CurrentUser = {
  name: "Hong Gildong",
  email: "user@example.com",
};

export interface Stat {
  title: string;
  value: string;
  // 전월 대비 변화율(%)
  change: number;
  icon: LucideIcon;
}

export const stats: Stat[] = [
  { title: "총 매출", value: "₩45,231,890", change: 20.1, icon: DollarSign },
  { title: "신규 가입자", value: "2,350", change: 18.2, icon: Users },
  { title: "주문 수", value: "12,234", change: -4.3, icon: CreditCard },
  { title: "활성 사용자", value: "573", change: 2.5, icon: Activity },
];

export type OrderStatus = "completed" | "pending" | "failed";

export interface Order {
  id: string;
  customer: string;
  email: string;
  amount: number;
  status: OrderStatus;
  // ISO 8601 문자열 (date-fns로 포맷)
  createdAt: string;
}

export const recentOrders: Order[] = [
  { id: "ORD-1001", customer: "김민수", email: "minsu@example.com", amount: 125000, status: "completed", createdAt: "2026-12-12T09:24:00+09:00" },
  { id: "ORD-1002", customer: "이서연", email: "seoyeon@example.com", amount: 89000, status: "pending", createdAt: "2026-12-12T08:10:00+09:00" },
  { id: "ORD-1003", customer: "박지훈", email: "jihoon@example.com", amount: 342000, status: "completed", createdAt: "2026-12-11T17:45:00+09:00" },
  { id: "ORD-1004", customer: "최유진", email: "yujin@example.com", amount: 56000, status: "failed", createdAt: "2026-12-11T13:02:00+09:00" },
  { id: "ORD-1005", customer: "정다은", email: "daeun@example.com", amount: 210000, status: "completed", createdAt: "2026-12-10T20:31:00+09:00" },
];

export interface Goal {
  label: string;
  value: number;
}

export const monthlyGoals: Goal[] = [
  { label: "매출 목표", value: 72 },
  { label: "신규 가입 목표", value: 54 },
  { label: "고객 만족도", value: 91 },
];

export type UserStatus = "active" | "inactive" | "pending";

export interface User {
  id: number;
  name: string;
  email: string;
  role: "관리자" | "편집자" | "뷰어";
  status: UserStatus;
  joinedAt: string;
}

// 데이터 테이블 예제용 사용자 목록 (페이지네이션 확인을 위해 25건 생성)
const userNames = [
  "김민수", "이서연", "박지훈", "최유진", "정다은", "강현우", "조수빈", "윤태호", "장예린", "임도윤",
  "한지민", "오세훈", "서가을", "신동혁", "권나래", "황준서", "안채원", "송민재", "류하늘", "홍길동",
  "문소리", "양재현", "배수지", "백승호", "남주희",
];

export const users: User[] = userNames.map((name, index) => ({
  id: index + 1,
  name,
  email: `user${index + 1}@example.com`,
  role: index % 7 === 0 ? "관리자" : index % 3 === 0 ? "편집자" : "뷰어",
  status: index % 6 === 5 ? "inactive" : index % 5 === 4 ? "pending" : "active",
  joinedAt: new Date(Date.UTC(2026, index % 12, (index % 27) + 1)).toISOString(),
}));
