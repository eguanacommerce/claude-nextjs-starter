import type { Metadata } from "next";

import { UsersTable } from "@/components/examples/users-table";
import { users } from "@/lib/mock-data";

export const metadata: Metadata = { title: "데이터 테이블" };

export default function DataTableExamplePage() {
  return <UsersTable users={users} />;
}
