import Link from "next/link";
import { Download } from "lucide-react";

import { PageHeader } from "@/components/common/page-header";
import { RecentOrdersTable } from "@/components/dashboard/recent-orders-table";
import { StatCard } from "@/components/dashboard/stat-card";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress";
import { monthlyGoals, recentOrders, stats } from "@/lib/mock-data";

// 대시보드 개요 페이지
export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="개요"
        description="서비스 주요 지표를 한눈에 확인하세요."
        actions={
          <Button variant="outline">
            <Download data-icon="inline-start" />
            내보내기
          </Button>
        }
      />

      {/* KPI 카드: 모바일 1열 → 태블릿 2열 → 데스크톱 4열 */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>최근 주문</CardTitle>
            <CardDescription>최근 5건의 주문 내역입니다.</CardDescription>
            <CardAction>
              <Link
                href="/dashboard"
                className={buttonVariants({ variant: "ghost", size: "sm" })}
              >
                전체 보기
              </Link>
            </CardAction>
          </CardHeader>
          <CardContent>
            <RecentOrdersTable orders={recentOrders} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>이번 달 목표</CardTitle>
            <CardDescription>목표 대비 달성률</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {monthlyGoals.map((goal) => (
              <Progress key={goal.label} value={goal.value}>
                <ProgressLabel>{goal.label}</ProgressLabel>
                <ProgressValue />
              </Progress>
            ))}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
