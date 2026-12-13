import { expect, test } from "./fixtures";

const routes = [
  { path: "/", heading: "아이디어를 바로 제품으로" },
  { path: "/examples", heading: "예제" },
  { path: "/examples/components", heading: "예제" },
  { path: "/examples/forms", heading: "예제" },
  { path: "/examples/data-table", heading: "예제" },
  { path: "/examples/states", heading: "예제" },
  { path: "/dashboard", heading: "개요" },
  { path: "/dashboard/settings", heading: "설정" },
];

for (const { path, heading } of routes) {
  test(`${path} 가 렌더링되고 가로 스크롤이 없다`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(heading);

    // 반응형 확인: 문서 너비가 화면을 넘지 않아야 함
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test("없는 경로는 404 화면을 보여준다", async ({ page }) => {
  const response = await page.goto("/not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByText("페이지를 찾을 수 없습니다")).toBeVisible();
});
