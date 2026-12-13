import type { Metadata } from "next";

import { ContactForm } from "@/components/examples/contact-form";
import { ExampleSection } from "@/components/examples/example-section";
import { LoginForm } from "@/components/examples/login-form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const metadata: Metadata = { title: "폼" };

// 폼 예제: 탭으로 로그인 / 문의 전환
export default function FormsExamplePage() {
  return (
    <Tabs defaultValue="login" className="mx-auto w-full max-w-lg">
      <TabsList>
        <TabsTrigger value="login">로그인</TabsTrigger>
        <TabsTrigger value="contact">문의하기</TabsTrigger>
      </TabsList>
      <TabsContent value="login">
        <ExampleSection title="로그인" contentClassName="block">
          <LoginForm />
        </ExampleSection>
      </TabsContent>
      <TabsContent value="contact">
        <ExampleSection title="문의하기" contentClassName="block">
          <ContactForm />
        </ExampleSection>
      </TabsContent>
    </Tabs>
  );
}
