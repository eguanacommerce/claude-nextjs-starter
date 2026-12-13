import { defineConfig, devices } from "@playwright/test";

const PORT = 3125;
const baseURL = `http://localhost:${PORT}`;

// E2E_DEV=1 이면 개발 서버로 실행 (하이드레이션 등 개발 모드 경고까지 검출)
const useDevServer = Boolean(process.env.E2E_DEV);

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  reporter: "list",
  use: {
    baseURL,
    locale: "ko-KR",
    colorScheme: "light",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: useDevServer
      ? `npx next dev -p ${PORT}`
      : `npm run build && npx next start -p ${PORT}`,
    url: baseURL,
    reuseExistingServer: false,
    timeout: 180_000,
  },
});
