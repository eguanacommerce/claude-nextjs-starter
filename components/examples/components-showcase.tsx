"use client";

import { useState } from "react";
import { Bell, Copy, Loader2, MoreHorizontal, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { ExampleSection } from "@/components/examples/example-section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const buttonVariantList = ["default", "secondary", "outline", "ghost", "destructive", "link"] as const;
const badgeVariantList = ["default", "secondary", "outline", "destructive"] as const;

// UI 컴포넌트 동작 데모
export function ComponentsShowcase() {
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(40);

  const simulateLoading = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  };

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <ExampleSection title="Button" description="variant · size · 아이콘 · 로딩 상태">
        {buttonVariantList.map((variant) => (
          <Button key={variant} variant={variant}>
            {variant}
          </Button>
        ))}
        <Button size="sm">sm</Button>
        <Button size="lg">lg</Button>
        <Button size="icon" aria-label="추가">
          <Plus />
        </Button>
        <Button onClick={simulateLoading} disabled={loading}>
          {loading && <Loader2 className="animate-spin" data-icon="inline-start" />}
          {loading ? "처리 중" : "로딩 보기"}
        </Button>
      </ExampleSection>

      <ExampleSection title="Badge · Avatar" description="상태 표시와 사용자 표현">
        {badgeVariantList.map((variant) => (
          <Badge key={variant} variant={variant}>
            {variant}
          </Badge>
        ))}
        <AvatarGroup>
          {["KM", "LS", "PJ"].map((initials) => (
            <Avatar key={initials}>
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
          ))}
        </AvatarGroup>
      </ExampleSection>

      <ExampleSection title="Alert" contentClassName="flex-col items-stretch">
        <Alert>
          <Bell />
          <AlertTitle>알림</AlertTitle>
          <AlertDescription>새 업데이트가 준비되었습니다.</AlertDescription>
        </Alert>
        <Alert variant="destructive">
          <Trash2 />
          <AlertTitle>주의</AlertTitle>
          <AlertDescription>삭제한 데이터는 복구할 수 없습니다.</AlertDescription>
        </Alert>
      </ExampleSection>

      <ExampleSection title="Overlay" description="Tooltip · Dropdown · Dialog · 확인창">
        <Tooltip>
          <TooltipTrigger render={<Button variant="outline" />}>
            툴팁
          </TooltipTrigger>
          <TooltipContent>마우스를 올리면 표시됩니다.</TooltipContent>
        </Tooltip>

        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button variant="outline" size="icon" aria-label="더보기" />}
          >
            <MoreHorizontal />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-40">
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={() => toast("편집을 선택했습니다.")}>
                <Pencil />
                편집
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => toast("복사했습니다.")}>
                <Copy />
                복사
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <Trash2 />
              삭제
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Dialog>
          <DialogTrigger render={<Button variant="outline" />}>
            다이얼로그
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>이름 변경</DialogTitle>
              <DialogDescription>새 프로젝트 이름을 입력하세요.</DialogDescription>
            </DialogHeader>
            <Input aria-label="프로젝트 이름" defaultValue="Starter Kit" />
            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>취소</DialogClose>
              <DialogClose
                render={<Button />}
                onClick={() => toast.success("변경되었습니다.")}
              >
                저장
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <ConfirmDialog
          trigger={<Button variant="destructive">삭제</Button>}
          title="정말 삭제할까요?"
          description="이 작업은 되돌릴 수 없습니다."
          confirmText="삭제"
          destructive
          onConfirm={() => toast.success("삭제되었습니다.")}
        />
      </ExampleSection>

      <ExampleSection title="Toast" description="sonner 알림">
        <Button variant="outline" onClick={() => toast.success("저장되었습니다.")}>
          성공
        </Button>
        <Button variant="outline" onClick={() => toast.error("오류가 발생했습니다.")}>
          에러
        </Button>
        <Button variant="outline" onClick={() => toast.info("새 소식이 있습니다.")}>
          정보
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast.promise(new Promise((resolve) => setTimeout(resolve, 1500)), {
              loading: "업로드 중...",
              success: "업로드 완료",
              error: "업로드 실패",
            })
          }
        >
          Promise
        </Button>
      </ExampleSection>

      <ExampleSection title="Progress · Skeleton" contentClassName="flex-col items-stretch gap-4">
        <Progress value={progress}>
          <ProgressLabel>업로드</ProgressLabel>
          <ProgressValue />
        </Progress>
        <Button
          variant="outline"
          className="self-start"
          onClick={() => setProgress((value) => (value >= 100 ? 0 : value + 20))}
        >
          진행 +20%
        </Button>
        <div className="flex items-center gap-3">
          <Skeleton className="size-10 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        </div>
      </ExampleSection>

      <ExampleSection title="Tabs" contentClassName="block">
        <Tabs defaultValue="account">
          <TabsList>
            <TabsTrigger value="account">계정</TabsTrigger>
            <TabsTrigger value="password">비밀번호</TabsTrigger>
          </TabsList>
          <TabsContent value="account" className="py-2 text-muted-foreground">
            계정 정보를 관리하는 탭입니다.
          </TabsContent>
          <TabsContent value="password" className="py-2 text-muted-foreground">
            비밀번호를 변경하는 탭입니다.
          </TabsContent>
        </Tabs>
      </ExampleSection>

      <ExampleSection title="Accordion" contentClassName="block">
        <Accordion>
          <AccordionItem value="a">
            <AccordionTrigger>배송은 얼마나 걸리나요?</AccordionTrigger>
            <AccordionContent>보통 2~3일 이내에 도착합니다.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="b">
            <AccordionTrigger>환불이 가능한가요?</AccordionTrigger>
            <AccordionContent>수령 후 7일 이내에 가능합니다.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </ExampleSection>
    </div>
  );
}
