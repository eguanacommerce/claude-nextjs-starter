import { TrendingDown, TrendingUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string;
  // 전월 대비 변화율(%)
  change?: number;
  icon?: LucideIcon;
}

// KPI 통계 카드
export function StatCard({ title, value, change, icon: Icon }: StatCardProps) {
  const isPositive = (change ?? 0) >= 0;
  const TrendIcon = isPositive ? TrendingUp : TrendingDown;

  return (
    <Card>
      <CardHeader>
        <CardDescription>{title}</CardDescription>
        <CardTitle className="text-2xl font-semibold tabular-nums">
          {value}
        </CardTitle>
        {Icon && (
          <CardAction>
            <Icon className="size-4 text-muted-foreground" />
          </CardAction>
        )}
      </CardHeader>
      {change !== undefined && (
        <CardContent>
          <p
            className={cn(
              "flex items-center gap-1 text-xs",
              isPositive
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-destructive"
            )}
          >
            <TrendIcon className="size-3.5" />
            {isPositive ? "+" : ""}
            {change}%
            <span className="text-muted-foreground">전월 대비</span>
          </p>
        </CardContent>
      )}
    </Card>
  );
}
