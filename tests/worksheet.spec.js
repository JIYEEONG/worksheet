import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  await page.goto("./");
  await expect(
    page.getByRole("heading", { name: "생활 속 인지활동 검사" }),
  ).toBeVisible();
  page.appErrors = errors;
});

test.afterEach(async ({ page }) => {
  expect(page.appErrors).toEqual([]);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
  ).toBe(true);
});

test("가상 사례의 6개 영역과 12주 학습지 24장", async ({ page }) => {
  test.setTimeout(90000);
  await page.getByRole("button", { name: "가상 사례로 전 과정 보기" }).click();
  const domains = page.locator("button.nrArea");
  await expect(domains).toHaveCount(6);
  for (const domain of await domains.all()) {
    await domain.click();
    await expect(domain).toHaveAttribute("aria-pressed", "true");
  }
  await page.getByRole("button", { name: "맞춤 학습지" }).click();
  const weeks = page.locator(".nrWeek button");
  await expect(weeks).toHaveCount(12);
  for (const week of await weeks.all()) {
    await week.click();
    await expect(week).toHaveAttribute("aria-pressed", "true");
    const sheets = page.locator(".cpPair button");
    await expect(sheets).toHaveCount(2);
    for (const sheet of await sheets.all()) {
      await sheet.click();
      await expect(sheet).toHaveAttribute("aria-pressed", "true");
      await expect(sheet.locator("b")).not.toBeEmpty();
      await page.evaluate(() =>
        Promise.all(
          [...document.images].map((img) => {
            img.loading = "eager";
            return img.decode();
          }),
        ),
      );
    }
  }
  await page.getByRole("button", { name: "학습 추이", exact: true }).click();
  await expect(page.getByText("12주 학습 추이", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "사례 종료" }).click();
  expect(
    await page.evaluate(() => localStorage.getItem("carefor.complete.1")),
  ).toBeNull();
});

test("전체 검사 연습을 시작하면 새로고침 후에도 기록 유지", async ({
  page,
}) => {
  await page.getByRole("button", { name: "전체 108문항" }).click();
  await page.getByRole("button", { name: "검사 시작" }).click();
  await page.getByRole("checkbox", { name: /참여 의사/ }).check();
  await page.getByRole("button", { name: "연습 시작" }).click();
  await expect(page.getByText(/사과와 우유를 골라/).first()).toBeVisible();
  await page.reload();
  const saved = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("carefor.complete.1")),
  );
  expect(saved.all).toBe(true);
  expect(saved.started).toBeTruthy();
  expect(saved.progress).toBeTruthy();
});

test("결과 화면의 1주차 활동과 실제 학습지의 내용이 일치한다", async ({
  page,
}) => {
  await page.getByRole("button", { name: "가상 사례로 전 과정 보기" }).click();
  const bars = page.locator(".domain-bars button");
  await expect(bars).toHaveCount(6);
  await expect(bars.last()).toContainText("14/16");
  await expect(bars.last()).toContainText("88%");
  const rows = page.locator(".week-sheet li");
  await expect(rows).toHaveCount(6);
  await expect(rows.first()).toContainText("준비물 고르기");
  await expect(rows.first()).toContainText("기초 · 중점");
  const prompts = await rows.locator("p").allInnerTexts();
  await bars.first().click();
  await expect(page.locator(".detail-anchor")).toHaveText("언어기능 상세 결과");
  await expect(page.locator(".detail-anchor")).toBeInViewport();
  for (const slot of [0, 1]) {
    await page.locator(".week-sheet button").nth(slot).click();
    await expect(page.locator(".nrWeek button").first()).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(page.locator(".cpPair button").nth(slot)).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(page.locator(".cpTask h3")).toHaveText(
      prompts.slice(3 * slot, 3 * slot + 3),
    );
    await page
      .getByRole("button", { name: "검사 근거", exact: true })
      .first()
      .click();
  }
  await page.getByRole("button", { name: "학습 추이", exact: true }).click();
  await expect(page.locator(".cpTrend")).toContainText("1주");
});

test("집계할 응답이 없으면 0% 대신 예시임을 표시한다", async ({ page }) => {
  await page.getByRole("button", { name: "검사 결과 0건" }).click();
  await expect(page.locator(".domain-bars button b")).toHaveText(
    Array(6).fill("집계 전"),
  );
  await expect(page.locator(".priority-summary")).toContainText(
    "검사 전 활동 예시",
  );
  await expect(page.locator(".week-sheet li")).toHaveCount(6);
});
