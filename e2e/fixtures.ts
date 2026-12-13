import { expect, test as base } from "@playwright/test";

// 모든 테스트에서 브라우저 콘솔 에러와 런타임 예외를 감시
export const test = base.extend<{ consoleGuard: void }>({
  consoleGuard: [
    async ({ page }, use) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (message) => {
        if (message.type() !== "error") return;
        // 404 확인 테스트에서 발생하는 리소스 로드 메시지는 제외
        if (message.text().startsWith("Failed to load resource")) return;
        errors.push(message.text());
      });

      await use();

      expect(errors, "브라우저 콘솔 에러").toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };
