import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatCurrency, formatDate } from "@/lib/format";
import type { Order, OrderStatus } from "@/lib/mock-data";

// 주문 상태별 배지 스타일/라벨
const statusMap: Record<
  OrderStatus,
  { label: string; variant: "default" | "secondary" | "destructive" }
> = {
  completed: { label: "완료", variant: "default" },
  pending: { label: "대기", variant: "secondary" },
  failed: { label: "실패", variant: "destructive" },
};

// 최근 주문 테이블 (모바일에서는 일부 컬럼 숨김)
export function RecentOrdersTable({ orders }: { orders: Order[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>고객</TableHead>
          <TableHead className="hidden sm:table-cell">상태</TableHead>
          <TableHead className="hidden md:table-cell">일시</TableHead>
          <TableHead className="text-right">금액</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {orders.map((order) => {
          const status = statusMap[order.status];
          return (
            <TableRow key={order.id}>
              <TableCell>
                <div className="font-medium">{order.customer}</div>
                <div className="text-xs text-muted-foreground">
                  {order.email}
                </div>
              </TableCell>
              <TableCell className="hidden sm:table-cell">
                <Badge variant={status.variant}>{status.label}</Badge>
              </TableCell>
              <TableCell className="hidden text-muted-foreground md:table-cell">
                {formatDate(order.createdAt)}
              </TableCell>
              <TableCell className="text-right tabular-nums">
                {formatCurrency(order.amount)}
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
