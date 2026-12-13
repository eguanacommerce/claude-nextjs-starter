"use client";

import { useEffect } from "react";
import { TriangleAlert } from "lucide-react";

import { EmptyState } from "@/components/common/empty-state";
import { Button } from "@/components/ui/button";

// 런타임 에러 경계 (Client Component 필수)
export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    // 에러 리포팅 서비스(Sentry 등) 연동 위치
    console.error(error);
  }, [error]);

  return (
    <main className="flex flex-1 items-center justify-center p-6">
      <EmptyState
        icon={TriangleAlert}
        title="문제가 발생했습니다"
        description="일시적인 오류일 수 있습니다. 잠시 후 다시 시도해 주세요."
        action={<Button onClick={() => retry()}>다시 시도</Button>}
      />
    </main>
  );
}
