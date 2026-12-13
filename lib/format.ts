import { format } from "date-fns";
import { ko } from "date-fns/locale";

// 금액 포맷 (원화) — 표준 Intl API 사용
const currencyFormatter = new Intl.NumberFormat("ko-KR", {
  style: "currency",
  currency: "KRW",
});

export function formatCurrency(amount: number): string {
  return currencyFormatter.format(amount);
}

// 날짜 포맷 — date-fns 사용 (기본: 2026.12.12 09:24)
export function formatDate(
  date: string | Date,
  pattern = "yyyy.MM.dd HH:mm"
): string {
  return format(new Date(date), pattern, { locale: ko });
}
