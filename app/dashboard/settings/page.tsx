import type { Metadata } from "next";

import { PageHeader } from "@/components/common/page-header";
import { ProfileForm } from "@/components/dashboard/profile-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "설정",
};

// 설정 페이지 — 폼 검증 예시
export default function SettingsPage() {
  return (
    <>
      <PageHeader title="설정" description="계정 정보와 환경설정을 관리합니다." />
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>프로필</CardTitle>
          <CardDescription>
            다른 사용자에게 표시되는 정보입니다.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ProfileForm />
        </CardContent>
      </Card>
    </>
  );
}
