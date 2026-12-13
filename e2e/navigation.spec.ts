import { expect, test } from "./fixtures";

test("테마를 다크 모드로 전환한다", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "테마 변경" }).click();
  await page.getByRole("menuitemradio", { name: "다크" }).click();
  await expect(page.locator("html")).toHaveClass(/dark/);
});

test("모바일 메뉴로 예제 페이지에 이동한다", async ({ page, isMobile }) => {
  test.skip(!isMobile, "모바일 전용");

  await page.goto("/");
  await page.getByRole("button", { name: "메뉴 열기" }).click();
  await page.getByRole("dialog").getByRole("link", { name: "예제" }).click();
  await expect(page).toHaveURL(/\/examples$/);
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("대시보드 사이드바로 설정 페이지에 이동한다", async ({ page, isMobile }) => {
  await page.goto("/dashboard");
  // 모바일에서는 사이드바가 Sheet로 열림
  if (isMobile) {
    await page.getByRole("button", { name: "Toggle Sidebar" }).click();
  }
  await page.getByRole("link", { name: "설정", exact: true }).click();
  await expect(page).toHaveURL(/\/dashboard\/settings$/);
});

test("사용자 메뉴가 열리고 로그아웃 안내가 표시된다", async ({ page }) => {
  await page.goto("/dashboard");
  await page.getByRole("button", { name: "사용자 메뉴" }).click();
  await page.getByRole("menuitem", { name: "로그아웃" }).click();
  await expect(page.getByText("로그아웃 기능은 인증 연동 후")).toBeVisible();
});

test("이동 요소는 링크 역할을 가진다", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("link", { name: "대시보드 보기" })
  ).toHaveAttribute("href", "/dashboard");
});
