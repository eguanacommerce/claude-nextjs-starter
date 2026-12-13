import type { Metadata } from "next";

import { ComponentsShowcase } from "@/components/examples/components-showcase";

export const metadata: Metadata = { title: "컴포넌트" };

export default function ComponentsExamplePage() {
  return <ComponentsShowcase />;
}
