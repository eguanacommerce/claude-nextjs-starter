"use client";

import { useState } from "react";
import Link from "next/link";
import { FolderOpen, Inbox, RefreshCw, TriangleAlert } from "lucide-react";

import { EmptyState } from "@/components/common/empty-state";
import { ExampleSection } from "@/components/examples/example-section";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button, buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

type LoadState = "loading" | "error" | "success";

// 빈 상태 · 로딩 · 에러 패턴 데모
export function StatesShowcase() {
  const [state, setState] = useState<LoadState>("error");

  // 요청을 흉내 낸 재시도: 로딩 후 성공
  const retry = () => {
    setState("loading");
    setTimeout(() => setState("success"), 1500);
  };

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <ExampleSection title="빈 상태" description="데이터가 없을 때" contentClassName="block">
        <EmptyState
          icon={Inbox}
          title="받은 알림이 없습니다"
          description="새로운 알림이 오면 여기에 표시됩니다."
        />
      </ExampleSection>

      <ExampleSection title="빈 상태 + 액션" contentClassName="block">
        <EmptyState
          icon={FolderOpen}
          title="프로젝트가 없습니다"
          description="첫 프로젝트를 만들어 시작해 보세요."
          action={<Button>새 프로젝트</Button>}
        />
      </ExampleSection>

      <ExampleSection
        title="에러 → 로딩 → 성공"
        description="다시 시도를 눌러 흐름을 확인하세요."
        contentClassName="flex-col items-stretch"
      >
        {state === "error" && (
          <>
            <Alert variant="destructive">
              <TriangleAlert />
              <AlertTitle>데이터를 불러오지 못했습니다</AlertTitle>
              <AlertDescription>네트워크 상태를 확인해 주세요.</AlertDescription>
            </Alert>
            <Button className="self-start" onClick={retry}>
              <RefreshCw data-icon="inline-start" />
              다시 시도
            </Button>
          </>
        )}
        {state === "loading" &&
          Array.from({ length: 3 }, (_, index) => (
            <div key={index} className="flex items-center gap-3">
              <Skeleton className="size-10 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            </div>
          ))}
        {state === "success" && (
          <>
            <Alert>
              <AlertTitle>불러오기 성공</AlertTitle>
              <AlertDescription>데이터가 정상적으로 로드되었습니다.</AlertDescription>
            </Alert>
            <Button variant="outline" className="self-start" onClick={() => setState("error")}>
              처음으로
            </Button>
          </>
        )}
      </ExampleSection>

      <ExampleSection title="404 페이지" description="app/not-found.tsx">
        <Link href="/not-exist" className={buttonVariants({ variant: "outline" })}>
          없는 페이지로 이동
        </Link>
      </ExampleSection>
    </div>
  );
}
