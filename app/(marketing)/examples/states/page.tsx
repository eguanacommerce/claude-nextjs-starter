import type { Metadata } from "next";

import { StatesShowcase } from "@/components/examples/states-showcase";

export const metadata: Metadata = { title: "상태 화면" };

export default function StatesExamplePage() {
  return <StatesShowcase />;
}
