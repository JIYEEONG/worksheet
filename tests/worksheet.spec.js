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
  await page.locator(".try-panel button").first().click();
  await page.locator("#review > summary").click();
  const domains = page.locator("button.nrArea");
  await expect(domains).toHaveCount(6);
  for (const domain of await domains.all()) {
    await domain.click();
    await expect(domain).toHaveAttribute("aria-pressed", "true");
  }
  await manage(page);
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
  await page.locator(".nrTop nav button").last().click();
  await page.locator(".staff>summary").click();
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
  await page.locator(".try-panel button").first().click();
  const bars = page.locator(".domain-bars button");
  await expect(bars).toHaveCount(6);
  await expect(bars.last()).toContainText("14/16");
  await expect(bars.last()).toContainText("88%");
  const rows = page.locator(".week-sheet li");
  await expect(rows).toHaveCount(6);
  await expect(rows.first()).toContainText("준비물 고르기");
  await expect(rows.first()).toContainText("쉬움 · 우선 연습");
  const prompts = await rows.locator("p").allInnerTexts();
  await bars.first().click();
  await expect(page.locator(".detail-anchor")).toHaveText(
    "말 이해하고 표현하기 상세 결과",
  );
  await expect(page.locator(".detail-anchor")).toBeInViewport();
  for (const slot of [0, 1]) {
    await page.locator(".week-sheet > button").nth(slot).click();
    await expect(page.locator(".paper h3")).toHaveText(
      prompts.slice(3 * slot, 3 * slot + 3),
    );
    await expect(page.locator(".paper .answer-key")).toHaveCount(0);
    await page
      .getByRole("dialog")
      .getByRole("button", { name: "닫기", exact: true })
      .click();
  }
  await page.locator(".generator .build").click();
  await page.locator(".nrTop nav button").last().click();
  await page.locator(".staff>summary").click();
  await expect(page.locator(".cpTrend")).toContainText("1주");
});

test("집계할 응답이 없으면 0% 대신 예시임을 표시한다", async ({ page }) => {
  await page.getByRole("button", { name: "검사 결과 0건" }).click();
  await expect(page.locator(".domain-bars button b")).toHaveText(
    Array(6).fill("집계 전"),
  );
  await expect(page.locator(".recommend")).toContainText("검사 전 활동 예시");
  await expect(page.locator(".week-sheet li")).toHaveCount(6);
});

test("결과별 맞춤 연습, 오답 재시도, 다음 문제와 기록 분리", async ({
  page,
}) => {
  await page.locator(".try-panel button").first().click();
  const score = page.locator(".domain-bars button").last();
  const dialog = page.getByRole("dialog");
  await page.locator(".recommend .launch").click();
  await expect(dialog).toContainText("비를 피할 물건을 하나 고르세요.");
  await dialog.getByText("신발", { exact: true }).click();
  await expect(dialog).toContainText("다른 보기를 골라 보세요");
  await dialog.getByText("우산", { exact: true }).click();
  await expect(dialog).toContainText("맞았어요");
  await dialog.getByText(/다음 연습/).click();
  await expect(dialog).toContainText("차를 담을 물건");
  await dialog.getByRole("button", { name: "닫기", exact: true }).click();
  await expect(score).toContainText("14/16");
  await page.locator(".nrTop nav button").last().click();
  await expect(page.locator(".practice-history")).toContainText("도움 후 완료");
  await page.getByText("사례 종료").click();
  expect(
    await page.evaluate(() => localStorage.getItem("carefor.complete.1")),
  ).toBeNull();
});

test("기억 연습에서 그림을 가리고 다시 본 기록을 유지한다", async ({
  page,
}) => {
  await page.getByRole("button", { name: "검사 결과 0건" }).click();
  await page.locator(".domain-bars button").nth(3).click();
  await page.locator("[data-skill=M4] .soft").click();
  await expect(page.locator(".picture-choice")).toHaveCount(0);
  await page.getByText("그림을 봤어요").click();
  await expect(page.locator(".practice-board")).toHaveCount(0);
  await page.getByText("그림 다시 보기").click();
  await page.getByText("그림을 봤어요").click();
  await page
    .locator(".picture-choice")
    .getByText("사과", { exact: true })
    .click();
  await page.getByText("마치기", { exact: true }).click();
  await page.reload();
  await page.locator(".nrTop nav button").last().click();
  await expect(page.locator(".practice-history")).toContainText("그림 다시 봄");
  const data = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("carefor.complete.1")),
  );
  expect(data.rows).toEqual({});
  expect(data.practice[0]).toMatchObject({
    id: "BG-M1-01",
    skill: "M4",
    reviewed: true,
    status: "도움 후 완료",
  });
});

test("진행자 활동과 주차별 학습 결과에 맞는 연습", async ({ page }) => {
  await page.locator(".try-panel button").first().click();
  await page.locator(".domain-bars button").first().click();
  await page.locator("[data-skill=L3] .soft").click();
  await expect(page.getByRole("dialog")).toContainText("생활 도구 이름 말하기");
  await page.getByRole("dialog").getByText("혼자 완료").click();
  await page.getByRole("dialog").getByText("마치기").click();
  await manage(page);
  const task = page.locator(".cpTask").first();
  await task
    .locator(".cpRecord select")
    .selectOption({ label: "도움 후 완료" });
  await task.locator(".practice-link").click();
  await expect(
    page.getByRole("dialog").locator(".practice-hint"),
  ).toBeVisible();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "닫기", exact: true })
    .click();
  await task.locator(".cpRecord select").selectOption({ label: "혼자 완료" });
  await task.locator(".practice-link").click();
  await expect(page.getByRole("dialog").locator(".practice-hint")).toHaveCount(
    0,
  );
});

async function manage(page) {
  await page.locator(".generator .build").click();
  await page.locator(".nrTop nav button").nth(2).click();
  await page.locator(".week-panel>.outline").click();
}

for (const [index, skill, n, title, answer] of [
  [0, "준비물 고르기", 4, "비 오기 전에 챙겨요", "우산"],
  [1, "부탁대로 물건 고르기", 6, "시장 가게에서", "우유"],
  [2, "봤던 그림 찾기", 5, "봤던 과일", "사과"],
]) {
  test(skill + " 맞춤 배정 · 생성 · 연습과 중단 복귀", async ({ page }) => {
    await page.locator(".try-panel button").nth(index).click();
    await expect(page.locator(".recommend h1")).toHaveText(skill);
    await expect(page.locator(".dose")).toContainText("12주 동안 " + n + "회");
    await expect(page.locator(".week-sheet li").first()).toContainText(skill);
    await expect(page.locator(".week-grid article")).toHaveCount(12);
    await expect(page.locator(".recommend .launch")).toBeInViewport();
    await page.locator(".generator .build").click();
    await expect(page.locator(".steps")).toContainText("1주차부터 " + n + "회");
    await page.locator(".gen-buttons .soft").click();
    const preview = page.locator(".paper-preview");
    await expect(preview.locator(".answer-line")).toHaveCount(3);
    await expect(preview.locator(".paper")).toContainText(skill);
    await preview.getByText("진행자용").click();
    await expect(preview.locator(".answer-key")).toHaveCount(3);
    await preview.getByText("담당자용").click();
    await expect(preview).toContainText("목표");
    await preview.getByLabel("주차 선택").selectOption("12");
    await preview.getByLabel("학습지 선택").selectOption("1");
    await expect(preview).toContainText("24 / 24");
    await preview.getByRole("button", { name: "닫기", exact: true }).click();
    await page.locator(".recommend .launch").click();
    const dialog = page.locator("dialog.linked-practice");
    await expect(dialog.locator("h2")).toHaveText(title);
    if (index === 2) await dialog.getByText("그림을 봤어요").click();
    await dialog.getByRole("button", { name: "닫기", exact: true }).click();
    await expect(page.locator(".recommend .launch")).toContainText("이어서");
    await page.locator(".recommend .launch").click();
    await expect(dialog.locator("h2")).toHaveText(title);
    if (index === 2) await dialog.getByText("그림을 봤어요").click();
    await dialog
      .locator(".picture-choice")
      .getByText(answer, { exact: true })
      .click();
    await expect(dialog).toContainText("맞았어요");
    await dialog.getByText(/다음 활동 ·/).click();
    await expect(dialog.locator("h2")).not.toHaveText(title);
    await dialog.getByRole("button", { name: "닫기", exact: true }).click();
    await expect(page.locator("#week-heading")).toContainText("1 / 6개 완료");
    await page
      .locator(".week-grid article")
      .last()
      .locator(".choose-week")
      .click();
    await expect(page.locator("#week-heading")).toContainText("12주차");
    await expect(page.locator(".week-sheet li")).toHaveCount(6);
    await page.locator(".nrTop nav button").last().click();
    await expect(page.locator(".completion")).toContainText("1 / 72");
    await page.getByText("사례 종료").click();
    expect(
      await page.evaluate(() => localStorage.getItem("carefor.complete.1")),
    ).toBeNull();
  });
}

test("검사 중에는 맞춤 계획이 아닌 예시와 공통 연습만 제공", async ({
  page,
}) => {
  await page.locator(".try-panel button").last().click();
  await expect(page.locator(".recommend")).toContainText("확인이 필요해요");
  await expect(page.locator(".dose,.build")).toHaveCount(0);
  await page.locator(".gen-buttons .soft").click();
  await expect(page.locator(".paper")).toContainText("구성 예시");
  await page
    .locator("dialog")
    .getByRole("button", { name: "닫기", exact: true })
    .click();
  await page.locator(".recommend .launch").click();
  await page.locator("dialog").getByText("건너뛰기").click();
  await page.locator("dialog").getByText("마치기").click();
  await expect(page.locator("#week-heading")).toContainText("0 / 6개 완료");
  await page.locator(".demo-strip select").selectOption("B");
  await expect(page.locator(".recommend")).toContainText("부탁대로");
  await expect(page.locator(".generator .build")).toBeVisible();
});

test("건너뛴 연습은 다음 활동으로 이동하고, 같은 활동의 반복은 한 번만 센다", async ({
  page,
}) => {
  await page.locator(".try-panel button").first().click();
  const dialog = page.locator("dialog.linked-practice");
  await page.locator(".recommend .launch").click();
  await dialog.getByText("건너뛰기").click();
  await dialog.getByText("마치기").click();
  await expect(page.locator(".start-area")).toContainText("순서대로 놓기");
  await expect(page.locator("#week-heading")).toContainText("0 / 6개 완료");
  await page.locator(".week-sheet .practice-title").first().click();
  await dialog.getByText("우산", { exact: true }).click();
  await dialog.getByText(/다음 연습 ·/).click();
  await dialog.getByText("컵", { exact: true }).click();
  await dialog.getByText("마치기").click();
  await page.locator(".generator .build").click();
  await expect(page.locator("#week-heading")).toContainText("1 / 6개 완료");
  await expect(page.locator(".domain-bars button").last()).toContainText(
    "14/16",
  );
  await page.locator(".nrTop nav button").last().click();
  await expect(page.locator(".completion h2")).toContainText("1 / 72개");
  await expect(page.locator(".practice-history > div")).toHaveCount(3);
});

test("아이콘의 동작 이름과 키보드 조작, 문항별 응답 안내", async ({ page }) => {
  await page.locator(".try-panel button").first().click();
  const weekly = page.locator(".overview-week");
  await expect(weekly.locator(".sheet-link")).toHaveCount(2);
  await expect(weekly.locator(".practice-title .play-label")).toHaveCount(6);
  await page.locator(".generator .build").click();
  const trigger = weekly.getByRole("button", { name: /1주차 1장.*미리보기/ });
  await trigger.press("Enter");
  const preview = page.getByRole("dialog");
  await expect(preview.locator(".answer-line")).toHaveText([
    "고르기",
    "순서대로 놓기",
    "말하기",
  ]);
  await expect(preview.locator(".answer-key")).toHaveCount(0);
  await preview.getByLabel("학습지 선택").selectOption("1");
  await expect(preview.locator(".answer-line")).toHaveText([
    "고르기",
    "선으로 잇기",
    "말하기",
  ]);
  await preview
    .getByRole("button", { name: "닫기", exact: true })
    .press("Enter");
  await expect(preview).toHaveCount(0);
  await page.locator(".nrTop nav button").nth(2).click();
  const previous = page.getByRole("button", { name: "이전 주", exact: true });
  const next = page.getByRole("button", { name: "다음 주", exact: true });
  await expect(previous).toBeDisabled();
  await next.press("Enter");
  await expect(page.locator("#week-heading")).toContainText("2주차");
  await previous.press("Space");
  await expect(page.locator("#week-heading")).toContainText("1주차");
  await page.getByLabel("연습 주차").selectOption("12");
  await expect(next).toBeDisabled();
  const buttons = page.locator(".icon-button");
  for (const control of await buttons.all()) {
    await expect(control).toHaveAccessibleName(/이전 주|다음 주/);
    const box = await control.boundingBox();
    expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(48);
  }
});
