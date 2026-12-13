import { expect, test } from "./fixtures";

test.describe("폼", () => {
  test("로그인 폼은 검증 에러를 보여주고 정상 입력 시 제출된다", async ({ page }) => {
    await page.goto("/examples/forms");
    await page.getByRole("button", { name: "로그인" }).click();
    await expect(page.getByText("올바른 이메일 형식이 아닙니다.")).toBeVisible();
    await expect(page.getByText("비밀번호는 8자 이상이어야 합니다.")).toBeVisible();

    await page.getByLabel("이메일").fill("user@example.com");
    await page.getByLabel("비밀번호").fill("password123");
    await page.getByRole("checkbox", { name: "로그인 상태 유지" }).click();
    await page.getByRole("button", { name: "로그인" }).click();
    await expect(page.getByText("user@example.com 로 로그인했습니다.")).toBeVisible();
  });

  test("문의 폼은 필수 동의를 검사하고 제출 후 초기화된다", async ({ page }) => {
    await page.goto("/examples/forms");
    await page.getByRole("tab", { name: "문의하기" }).click();

    await page.getByLabel("이름").fill("홍길동");
    await page.getByLabel("이메일").fill("user@example.com");
    await page.getByLabel("문의 유형").click();
    await page.getByRole("option", { name: "오류 신고" }).click();
    await page.getByLabel("내용").fill("테스트 문의 내용입니다. 확인 부탁드립니다.");
    await page.getByRole("button", { name: "보내기" }).click();
    await expect(page.getByText("개인정보 수집에 동의해 주세요.")).toBeVisible();

    await page.getByRole("checkbox", { name: /개인정보 수집/ }).click();
    await page.getByRole("button", { name: "보내기" }).click();
    await expect(page.getByText("문의가 접수되었습니다.")).toBeVisible();
    await expect(page.getByLabel("이름")).toHaveValue("");
  });
});

test("데이터 테이블의 검색 · 필터 · 페이지 이동이 동작한다", async ({ page }) => {
  await page.goto("/examples/data-table");
  await expect(page.getByText("총 25명")).toBeVisible();

  await page.getByRole("button", { name: "2", exact: true }).click();
  await expect(page.getByText("user9@example.com")).toBeVisible();

  await page.getByRole("tab", { name: "비활성" }).click();
  await expect(page.getByText("총 4명")).toBeVisible();

  await page.getByRole("tab", { name: "전체" }).click();
  await page.getByLabel("이름 또는 이메일 검색").fill("김민수");
  await expect(page.getByText("총 1명")).toBeVisible();

  await page.getByLabel("이름 또는 이메일 검색").fill("없는사용자");
  await expect(page.getByText("검색 결과가 없습니다")).toBeVisible();
});

test("다이얼로그 · 확인창 · 드롭다운이 동작한다", async ({ page }) => {
  await page.goto("/examples/components");

  await page.getByRole("button", { name: "다이얼로그" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "저장" }).click();
  await expect(page.getByText("변경되었습니다.")).toBeVisible();
  await expect(page.getByRole("dialog")).toBeHidden();

  await page.getByRole("button", { name: "삭제", exact: true }).click();
  await page.getByRole("alertdialog").getByRole("button", { name: "삭제" }).click();
  await expect(page.getByText("삭제되었습니다.")).toBeVisible();
  await expect(page.getByRole("alertdialog")).toBeHidden();

  await page.getByRole("button", { name: "더보기" }).click();
  await page.getByRole("menuitem", { name: "편집" }).click();
  await expect(page.getByText("편집을 선택했습니다.")).toBeVisible();
});

test("에러 상태에서 다시 시도하면 성공 상태가 된다", async ({ page }) => {
  await page.goto("/examples/states");
  await page.getByRole("button", { name: "다시 시도" }).click();
  await expect(page.getByText("불러오기 성공")).toBeVisible();
});

test("설정 폼을 저장하면 알림이 표시된다", async ({ page }) => {
  await page.goto("/dashboard/settings");
  await page.getByLabel("이름").fill("새 이름");
  await page.getByRole("button", { name: "저장" }).click();
  await expect(page.getByText("프로필이 저장되었습니다.")).toBeVisible();

  // 초기화 확인창: 값이 되돌아가고 창이 닫혀야 함
  await page.getByLabel("이름").fill("임시 이름");
  await page.getByRole("button", { name: "초기화" }).click();
  await page.getByRole("alertdialog").getByRole("button", { name: "초기화" }).click();
  await expect(page.getByRole("alertdialog")).toBeHidden();
  await expect(page.getByLabel("이름")).toHaveValue("새 이름");
});
