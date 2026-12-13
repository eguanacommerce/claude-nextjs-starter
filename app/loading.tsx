import { Loader2 } from "lucide-react";

// 전역 로딩 화면
export default function Loading() {
  return (
    <div className="flex flex-1 items-center justify-center p-6">
      <Loader2 className="size-6 animate-spin text-muted-foreground" />
      <span className="sr-only">로딩 중</span>
    </div>
  );
}
