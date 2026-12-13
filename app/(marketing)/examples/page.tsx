import Link from "next/link";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { examplesNav } from "@/config/nav";

// 예제 목록
export default function ExamplesPage() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {examplesNav.map(({ title, href, description, icon: Icon }) => (
        <Link key={href} href={href} className="rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
          <Card className="h-full transition-shadow hover:shadow-md">
            <CardHeader>
              {Icon && (
                <span className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </span>
              )}
              <CardTitle>{title}</CardTitle>
              <CardDescription>{description}</CardDescription>
            </CardHeader>
          </Card>
        </Link>
      ))}
    </div>
  );
}
