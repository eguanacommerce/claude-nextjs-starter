"use client";

import { useState } from "react";
import { Search, SearchX } from "lucide-react";
import { useDebounceValue } from "usehooks-ts";

import { EmptyState } from "@/components/common/empty-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
} from "@/components/ui/pagination";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatDate } from "@/lib/format";
import type { User, UserStatus } from "@/lib/mock-data";

const PAGE_SIZE = 8;

type StatusFilter = UserStatus | "all";

const statusMap: Record<
  UserStatus,
  { label: string; variant: "default" | "secondary" | "outline" }
> = {
  active: { label: "활성", variant: "default" },
  pending: { label: "대기", variant: "outline" },
  inactive: { label: "비활성", variant: "secondary" },
};

const filters: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "전체" },
  { value: "active", label: "활성" },
  { value: "pending", label: "대기" },
  { value: "inactive", label: "비활성" },
];

// 검색 · 상태 필터 · 페이지네이션 테이블 예제 (클라이언트 처리)
export function UsersTable({ users }: { users: User[] }) {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useDebounceValue("", 300);
  const [status, setStatus] = useState<StatusFilter>("all");
  const [page, setPage] = useState(1);

  const keyword = debouncedQuery.trim().toLowerCase();
  const filtered = users.filter(
    (user) =>
      (status === "all" || user.status === status) &&
      (!keyword ||
        user.name.toLowerCase().includes(keyword) ||
        user.email.toLowerCase().includes(keyword))
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const rows = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Tabs
          value={status}
          onValueChange={(value) => {
            setStatus(value as StatusFilter);
            setPage(1);
          }}
        >
          <TabsList>
            {filters.map((filter) => (
              <TabsTrigger key={filter.value} value={filter.value}>
                {filter.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <div className="relative sm:w-64">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="pl-8"
            aria-label="이름 또는 이메일 검색"
            placeholder="이름 · 이메일 검색"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setDebouncedQuery(event.target.value);
              setPage(1);
            }}
          />
        </div>
      </div>

      {rows.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title="검색 결과가 없습니다"
          description="검색어나 필터를 바꿔 보세요."
        />
      ) : (
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>이름</TableHead>
                <TableHead className="hidden sm:table-cell">역할</TableHead>
                <TableHead>상태</TableHead>
                <TableHead className="hidden md:table-cell">가입일</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="font-medium">{user.name}</div>
                    <div className="text-xs text-muted-foreground">{user.email}</div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">{user.role}</TableCell>
                  <TableCell>
                    <Badge variant={statusMap[user.status].variant}>
                      {statusMap[user.status].label}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground md:table-cell">
                    {formatDate(user.joinedAt, "yyyy.MM.dd")}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
        <p className="text-sm text-muted-foreground">총 {filtered.length}명</p>
        {/* 상태 기반 이동이므로 링크(<a>) 대신 버튼 사용 */}
        <Pagination className="mx-0 w-auto">
          <PaginationContent>
            <PaginationItem>
              <Button
                variant="ghost"
                disabled={currentPage === 1}
                onClick={() => setPage(currentPage - 1)}
              >
                이전
              </Button>
            </PaginationItem>
            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (number) => (
                <PaginationItem key={number}>
                  <Button
                    size="icon"
                    variant={number === currentPage ? "outline" : "ghost"}
                    aria-current={number === currentPage ? "page" : undefined}
                    onClick={() => setPage(number)}
                  >
                    {number}
                  </Button>
                </PaginationItem>
              )
            )}
            <PaginationItem>
              <Button
                variant="ghost"
                disabled={currentPage === totalPages}
                onClick={() => setPage(currentPage + 1)}
              >
                다음
              </Button>
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
}
