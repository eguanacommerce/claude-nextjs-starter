import { useMediaQuery } from "usehooks-ts";

// Tailwind md 브레이크포인트(768px) 기준
const MOBILE_BREAKPOINT = 768;

// 모바일 여부 감지 — 검증된 usehooks-ts 사용
// initializeWithValue: false → 서버/클라이언트 첫 렌더를 일치시켜 하이드레이션 오류 방지
export function useIsMobile() {
  return useMediaQuery(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`, {
    initializeWithValue: false,
  });
}
