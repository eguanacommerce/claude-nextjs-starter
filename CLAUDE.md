# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## 명령어

```bash
npm run dev        # 개발 서버 (localhost:3000)
npm run build      # 프로덕션 빌드
npm run lint       # ESLint
npx tsc --noEmit   # 타입 검사
npm run test:e2e   # Playwright E2E (빌드 후 3125 포트에서 실행)

# 테스트 하나만 실행 (-g 는 테스트 이름, --project 는 desktop | mobile)
npx playwright test e2e/examples.spec.ts -g "데이터 테이블" --project=desktop

# shadcn/ui 컴포넌트 추가
npx shadcn@latest add <name>
```

- 단위 테스트는 없고 E2E만 있다. 브라우저는 최초 1회 `npx playwright install chromium`.
- `E2E_DEV=1`이면 E2E가 개발 서버를 띄워 개발 모드 경고까지 잡는다. 단, 같은 폴더에서 `next dev`가 이미 실행 중이면 시작되지 않는다.
- 라우트를 옮기거나 지운 뒤 `tsc`가 `.next/types` 오류를 내면 `npm run build`로 타입을 다시 생성한다.

## 아키텍처

랜딩 · 예제 · 대시보드를 갖춘 스타터킷이다. 백엔드는 없고 데이터는 `lib/mock-data.ts`의 예시 값이다.

- **레이아웃 분리:** `app/(marketing)/`(헤더 + 푸터)와 `app/dashboard/`(사이드바 + 상단바). 전역 Provider(테마, 툴팁, 토스트)는 `components/providers/app-providers.tsx` 한 곳에서 감싼다.
- **컴포넌트 의존 방향:** `sections · dashboard · examples → layout → common → ui`. 역방향 import 금지. `components/ui/`는 shadcn 원본이므로 동작을 바꿔야 하면 `common/`에서 감싼다.
- **설정이 단일 출처:** `config/nav.ts` 하나가 헤더, 모바일 메뉴, 사이드바, 브레드크럼, 푸터, 예제 탭과 목록 카드를 모두 만든다. 사이트 이름 · URL은 `config/site.ts`.
- **폼:** `lib/validations/`의 zod 스키마 + react-hook-form `Controller` + `ui/field`. Select 옵션 배열은 스키마 파일에서 함께 export해 공유한다.

## 주의할 점

- **shadcn은 Base UI 기반**(`base-nova`)이다. Radix의 `asChild`가 아니라 `render` prop을 쓴다.
- **페이지 이동 요소**는 `<Button render={<Link />}>`로 만들지 않는다(버튼으로 읽힘). `<Link className={buttonVariants(...)}>`를 쓴다.
- **`AlertDialogAction`은 창을 닫지 않는다.** 확인창은 open 상태를 직접 관리하는 `components/common/confirm-dialog.tsx`를 쓴다.
- **`cacheComponents: true`:** `cookies()` 같은 런타임 API나 캐시되지 않는 `fetch`를 쓰는 컴포넌트는 `<Suspense>`로 감싼다.
- `cn`은 `clsx` + `tailwind-merge`를 대체하는 `cn` 패키지다(`lib/utils.ts`). 둘을 다시 설치하지 않는다.
- `error.tsx`는 `reset` 대신 `retry` prop을 사용한다.
- 유틸리티는 직접 구현하기 전에 이미 있는 라이브러리(`date-fns`, `usehooks-ts`, `zod`, `sonner`, `next-themes`)를 먼저 쓴다.

## E2E 작성 규칙

`test`와 `expect`는 `@playwright/test`가 아니라 `e2e/fixtures.ts`에서 가져온다. 브라우저 콘솔 에러가 나면 테스트가 실패하는 감시가 들어 있다. 모든 테스트는 desktop과 mobile 두 프로젝트에서 실행된다.
