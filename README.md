# Modern Web Starter Kit

Next.js App Router 기반의 모던 웹 스타터킷입니다. 랜딩 페이지와 대시보드 레이아웃, 다크 모드, 폼 검증, 상태 화면(404/에러/로딩)이 갖춰져 있어 바로 기능 개발을 시작할 수 있습니다.

## 기술 스택

| 영역 | 라이브러리 |
|---|---|
| 프레임워크 | Next.js 16 (App Router, Cache Components), React 19, TypeScript |
| 스타일 · UI | Tailwind CSS v4, shadcn/ui (`base-nova` 스타일, Base UI 기반), lucide-react |
| 폼 · 검증 | react-hook-form, zod, @hookform/resolvers |
| 유틸리티 | next-themes (테마), sonner (토스트), date-fns (날짜), usehooks-ts (훅), cn (클래스 병합) |

> 유틸리티는 직접 구현하지 않고 검증된 라이브러리를 사용합니다.

## 시작하기

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # 프로덕션 빌드
npm run lint    # ESLint
npm run test:e2e  # Playwright E2E (최초 1회: npx playwright install chromium)
```

| 경로 | 설명 |
|---|---|
| `/` | 랜딩 페이지 (Hero, Features, Tech Stack, FAQ, CTA) |
| `/examples` | 예제 목록 (컴포넌트, 폼, 데이터 테이블, 상태 화면) |
| `/dashboard` | 대시보드 개요 (KPI 카드, 주문 테이블, 목표 진행률) |
| `/dashboard/settings` | 설정 폼 예시 (RHF + Zod 검증, 토스트, 확인 다이얼로그) |

## 컴포넌트 계층

```
components/
├── ui/          L1 Primitives  — shadcn/ui 원본 (npx shadcn add로 추가, 직접 수정 최소화)
├── common/      L2 Composites  — ui를 조합한 범용 블록
│                 container, page-header, section-header, empty-state,
│                 logo, theme-toggle, confirm-dialog
├── layout/      L3 Layout      — 페이지 골격
│                 site-header, site-footer, main-nav, mobile-nav,
│                 app-sidebar, dashboard-header, breadcrumbs, user-nav
├── sections/    L4 Sections    — 랜딩 섹션 (hero, features, tech-stack, faq, cta)
├── dashboard/   L4 Feature     — 대시보드 전용 (stat-card, recent-orders-table, profile-form)
├── examples/    L4 Feature     — 예제 페이지 전용 (showcase, 폼, 테이블)
└── providers/   전역 Provider  — app-providers (Theme, Tooltip, Toaster)
```

**의존 방향:** `sections · dashboard → layout → common → ui` (역방향 import 금지)

## 폴더 구조

```
app/
├── layout.tsx              루트 레이아웃 (폰트, 메타데이터, Provider)
├── not-found.tsx           404
├── error.tsx               에러 경계
├── loading.tsx             전역 로딩
├── (marketing)/            헤더 + 푸터 레이아웃 (Route Group, URL에 영향 없음)
│   ├── layout.tsx
│   ├── page.tsx            랜딩
│   └── examples/           예제 페이지 (components, forms, data-table, states)
└── dashboard/              사이드바 + 상단바 레이아웃
    ├── layout.tsx
    ├── loading.tsx
    ├── page.tsx
    └── settings/page.tsx
config/
├── site.ts                 사이트 이름, 설명, URL, 외부 링크
└── nav.ts                  헤더 · 사이드바 · 푸터 메뉴
lib/
├── utils.ts                cn() 클래스 병합
├── format.ts               금액(Intl) · 날짜(date-fns) 포맷
├── mock-data.ts            예시 데이터 (실제 API로 교체)
└── validations/            zod 스키마
hooks/                      커스텀 훅 (use-mobile 등)
types/                      공용 타입
```

## 커스터마이징

- **사이트 정보:** `config/site.ts` 수정 → 메타데이터, 로고, 푸터에 반영
- **메뉴:** `config/nav.ts` 수정 → 헤더, 모바일 메뉴, 사이드바, 브레드크럼, 푸터에 반영
- **테마 색상:** `app/globals.css`의 CSS 변수(`:root`, `.dark`) 수정
- **기본 테마:** `components/providers/app-providers.tsx`의 `defaultTheme`
- **예시 데이터:** `lib/mock-data.ts`를 실제 API · DB 호출로 교체

## 새 페이지 추가 예시

```tsx
// app/dashboard/users/page.tsx
import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";

export const metadata: Metadata = { title: "사용자" };

export default function UsersPage() {
  return <PageHeader title="사용자" description="사용자 목록을 관리합니다." />;
}
```

`config/nav.ts`의 해당 메뉴에서 `disabled: true`를 제거하면 사이드바와 브레드크럼에 연결됩니다.

## shadcn/ui 컴포넌트 추가

```bash
npx shadcn@latest add calendar
```

이 프로젝트는 **Base UI 기반** 스타일이므로 Radix의 `asChild` 대신 `render` prop을 사용합니다.

```tsx
<DialogTrigger render={<Button variant="outline" />}>열기</DialogTrigger>
```

페이지를 이동하는 요소는 `Button`으로 감싸지 말고 링크에 버튼 스타일만 입힙니다. (접근성: 링크가 버튼으로 읽히지 않음)

```tsx
<Link href="/dashboard" className={buttonVariants({ size: "lg" })}>
  대시보드
</Link>
```

## 설치된 shadcn/ui 컴포넌트

| 우선순위 | 컴포넌트 |
|---|---|
| P0 레이아웃 | button, card, separator, sheet, dropdown-menu, avatar, badge, skeleton, tooltip, sonner, sidebar, breadcrumb |
| P1 폼 · 상태 | input, textarea, label, select, checkbox, switch, field, dialog, alert-dialog, alert, empty |
| P2 데이터 · 확장 | table, tabs, pagination, progress, command, scroll-area, accordion |

## 개발 시 주의사항

- `next.config.ts`에서 **Cache Components**가 켜져 있습니다. `cookies()`, `headers()` 같은 런타임 API나 캐시되지 않는 `fetch`를 쓰는 컴포넌트는 `<Suspense>`로 감싸야 합니다.
- 기본은 Server Component이며, 상태나 이벤트가 필요한 컴포넌트에만 `"use client"`를 추가합니다.
- `any` 타입은 사용하지 않습니다.
