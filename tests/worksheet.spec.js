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

test("검사 상세 결과를 확인하고 1주차 활동과 학습지 내용을 비교한다", async ({
  page,
}) => {
  await page.locator(".try-panel button").first().click();
  const bars = page.locator(".domain-bars button");
  await expect(bars).toHaveCount(6);
  await expect(bars.last()).toContainText("14/16");
  await expect(bars.last()).toContainText("88%");
  await bars.first().click();
  await expect(
    page.getByRole("dialog", { name: "언어 상세 결과" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await goPlan(page);
  const rows = page.locator(".week-sheet li");
  await expect(rows).toHaveCount(6);
  await expect(rows.first()).toContainText("준비물 고르기");
  await expect(rows.first()).toContainText("쉬움 · 우선 연습");
  const prompts = await rows.locator("p").allInnerTexts();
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
  await expect(page.locator(".recommend")).toContainText("검사 전이에요");
  await goPlan(page);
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
  await expect(page.locator(".practice-history .domain-tag")).toHaveText([
    "집행기능",
    "집행기능",
  ]);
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
  await skills(page, 3);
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
  await skills(page, 0);
  await page.locator("[data-skill=L3] .soft").click();
  await expect(page.getByRole("dialog")).toContainText("생활 도구 이름 말하기");
  await expect(page.locator(".practice-name .domain-tag")).toHaveText("언어");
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

async function goPlan(page) {
  await page.locator(".nrTop nav button").nth(2).click();
}
async function results(page) {
  await page.locator(".nrTop nav button").nth(1).click();
}
async function tab(page, name) {
  await page
    .locator(".plan-switch")
    .getByRole("button", { name, exact: true })
    .click();
}
async function skills(page, index) {
  await page.locator(".to-plan").click();
  await page.locator(".volumes button").nth(index).click();
  await page.locator(".area-practice>summary").click();
}
async function manage(page) {
  await goPlan(page);
  await page.locator(".generator .build").click();
  await page.locator(".week-panel>.outline").click();
}

for (const [index, skill, n, title, answer] of [
  [0, "준비물 고르기", 4, "비 오기 전에 챙겨요", "우산"],
  [1, "부탁대로 물건 고르기", 6, "시장 가게에서", "우유"],
  [2, "봤던 그림 찾기", 5, "봤던 과일", "사과"],
]) {
  test(skill + " 맞춤 배정 · 생성 · 연습과 중단 복귀", async ({ page }) => {
    await page.locator(".try-panel button").nth(index).click();
    const domain = ["집행기능", "언어", "기억력"][index];
    await expect(page.locator(".dose li .domain-tag").first()).toHaveText(
      domain,
    );
    await expect(page.locator(".dose li strong").first()).toHaveText(skill);
    await expect(page.locator(".dose li b").first()).toHaveText(
      "총 " + n + "회",
    );
    await expect(page.locator(".advice-heading")).toContainText("12주 기준");
    await expect(page.locator(".recommend .launch")).toBeInViewport({
      ratio: 1,
    });
    await expect(
      page.locator(
        ".generator,.week-grid,.week-sheet,.distribution,.skill-practice",
      ),
    ).toHaveCount(0);
    await page.locator(".to-plan").click();
    await expect(page.locator(".distribution h2")).toHaveText(
      "12주 추천 학습량",
    );
    await expect(page.locator(".skill-dose .domain-tag").first()).toHaveText(
      domain,
    );
    await expect(page.locator(".skill-dose > div").first()).toContainText(
      skill,
    );
    await expect(page.locator(".skill-dose > div").first()).toContainText(
      n + "회",
    );
    await tab(page, "주차별 활동");
    await expect(page.locator(".week-sheet li")).toHaveCount(6);
    await expect(page.locator(".week-sheet li").first()).toContainText(skill);
    await page.locator(".generator .build").click();
    await expect(page.locator(".steps")).toContainText("1주차부터 " + n + "회");
    await page.locator(".gen-buttons .soft").click();
    const preview = page.locator(".paper-preview");
    await expect(preview.locator(".answer-line")).toHaveCount(3);
    await expect(preview.locator(".paper")).toContainText(skill);
    await expect(preview.locator(".paper .domain-tag")).toHaveText([
      domain,
      domain,
      domain,
    ]);
    await preview.getByText("진행자용").click();
    await expect(preview.locator(".answer-key")).toHaveCount(3);
    await preview.getByText("담당자용").click();
    await expect(preview).toContainText("목표");
    await preview.getByLabel("주차 선택").selectOption("12");
    await preview.getByLabel("학습지 선택").selectOption("1");
    await expect(preview).toContainText("24 / 24");
    await preview.getByRole("button", { name: "닫기", exact: true }).click();
    await results(page);
    await page.locator(".recommend .launch").click();
    const dialog = page.locator("dialog.linked-practice");
    await expect(dialog.locator(".practice-name .domain-tag")).toHaveText(
      domain,
    );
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
    await goPlan(page);
    await expect(page.locator("#week-heading")).toContainText("1 / 6개 완료");
    await tab(page, "전체 일정");
    await expect(page.locator(".week-grid article")).toHaveCount(12);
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
  await page.locator(".to-plan").click();
  await expect(page.locator(".distribution h2")).toHaveText("12주 학습량 예시");
  await expect(page.locator(".build")).toHaveCount(0);
  await page.locator(".gen-buttons .soft").click();
  await expect(page.locator(".paper")).toContainText("구성 예시");
  await page
    .locator("dialog")
    .getByRole("button", { name: "닫기", exact: true })
    .click();
  await results(page);
  await page.locator(".recommend .launch").click();
  await page.locator("dialog").getByText("건너뛰기").click();
  await page.locator("dialog").getByText("마치기").click();
  await goPlan(page);
  await expect(page.locator("#week-heading")).toContainText("0 / 6개 완료");
  await page.locator(".demo-strip select").selectOption("B");
  await expect(page.locator(".recommend")).toContainText("부탁대로");
  await goPlan(page);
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
  await goPlan(page);
  await expect(page.locator("#week-heading")).toContainText("0 / 6개 완료");
  await page.locator(".week-sheet .practice-title").first().click();
  await dialog.getByText("우산", { exact: true }).click();
  await dialog.getByText(/다음 연습 ·/).click();
  await dialog.getByText("컵", { exact: true }).click();
  await dialog.getByText("마치기").click();
  await page.locator(".generator .build").click();
  await expect(page.locator("#week-heading")).toContainText("1 / 6개 완료");
  await results(page);
  await expect(page.locator(".domain-bars button").last()).toContainText(
    "14/16",
  );
  await page.locator(".nrTop nav button").last().click();
  await expect(page.locator(".completion h2")).toContainText("1 / 72개");
  await expect(page.locator(".practice-history > div")).toHaveCount(3);
});

test("아이콘의 동작 이름과 키보드 조작, 문항별 응답 안내", async ({ page }) => {
  await page.locator(".try-panel button").first().click();
  await goPlan(page);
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

test("작은 화면에서도 6개 영역과 연습 버튼이 한눈에 보인다", async ({
  page,
}) => {
  await page.locator(".try-panel button").first().click();
  await page.evaluate(() => document.fonts.ready);
  for (const id of ["A", "B", "C", "D"]) {
    await page.locator(".demo-strip select").selectOption(id);
    await expect(page.locator(".domain-bars button")).toHaveCount(6);
    if (id === "B")
      await expect(page.locator(".dose li b")).toHaveText(["총 6회", "총 6회"]);
    for (const [width, height] of [
      [390, 844],
      [320, 640],
    ]) {
      await page.setViewportSize({ width, height });
      await page.evaluate(() => window.scrollTo(0, 0));
      for (const selector of [
        ".domain-bars button:first-child",
        ".domain-bars button:last-child",
        ".recommend .launch",
        ".to-plan",
      ]) {
        await expect(page.locator(selector)).toBeInViewport({ ratio: 1 });
      }
    }
  }
});

test("추천 횟수와 실제 연습 주차 및 활동이 일치한다", async ({ page }) => {
  await page.locator(".try-panel button").first().click();
  await page.locator(".domain-bars button").last().click();
  await expect(page.getByRole("dialog")).toContainText("장바구니");
  await page.keyboard.press("Escape");
  await page.locator(".to-plan").click();
  const focus = page.locator(".skill-dose > div").first();
  await expect(focus).toBeInViewport();
  const weeks = focus.getByRole("button", { name: /주차 준비물 고르기 보기/ });
  await expect(weeks).toHaveText(["1주", "6주", "9주", "12주"]);
  await weeks.nth(2).click();
  await expect(page.locator("#week-heading")).toContainText("9주차");
  await expect(page.locator(".week-sheet .chosen-item")).toContainText(
    "준비물 고르기",
  );
});

test("검사 결과와 12주 72개 활동이 같은 6개 인지 영역을 표시한다", async ({
  page,
}) => {
  const domains = [
    "언어",
    "시공간 지각력",
    "지남력",
    "기억력",
    "주의력",
    "집행기능",
  ];
  await page.locator(".try-panel button").first().click();
  const chart = page.locator(".domain-bars button");
  for (const [index, domain] of domains.entries()) {
    await expect(chart.nth(index)).toHaveAccessibleName(
      new RegExp("^" + domain + " · "),
    );
    await chart.nth(index).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toHaveAccessibleName(domain + " 상세 결과");
    const tags = dialog.locator(".area-details .domain-tag");
    await expect(tags.first()).toBeVisible();
    expect(new Set(await tags.allTextContents())).toEqual(new Set([domain]));
    await page.keyboard.press("Escape");
  }
  await goPlan(page);
  await tab(page, "전체 일정");
  const tags = page.locator(".choose-week .domain-tag");
  await expect(tags).toHaveCount(24);
  const planned = await tags.allTextContents();
  expect(new Set(planned)).toEqual(new Set(domains));
  await tab(page, "주차별 활동");
  for (let w = 1; w <= 12; w++) {
    await page.getByLabel("연습 주차").selectOption(String(w));
    const sheets = page.locator(".week-sheet");
    for (let j = 0; j < 2; j++) {
      const area = planned[2 * (w - 1) + j];
      await expect(
        sheets.nth(j).locator(".practice-title .domain-tag"),
      ).toHaveText([area, area, area]);
      await expect(
        sheets.nth(j).locator("button").first(),
      ).toHaveAccessibleName(new RegExp(area));
    }
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
    ).toBe(true);
  }
});
