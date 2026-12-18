import { sampleSession } from "../fixtures.jsx";
import { newSession } from "../session.jsx";
import { skillCodes, allocateUnits, scheduleSheets } from "../allocation.jsx";

export const demos = {
  A: "준비물 챙기기",
  B: "부탁 이해하기",
  C: "봤던 그림 기억하기",
  D: "검사 진행 중",
};
export function createDemo(person) {
  const d = {
    ...newSession(),
    ...structuredClone(sampleSession),
    practiced: true,
    journal: {},
    shown: {},
  };
  if (person === "D") {
    const ids = Object.keys(d.rows).filter((n) => +n <= 12);
    for (const key of ["rows", "verdict"])
      d[key] = Object.fromEntries(
        Object.entries(d[key]).filter(([k]) => ids.includes(k)),
      );
    d.contexts = Object.fromEntries(Object.entries(d.contexts).slice(0, 1));
    d.levels = {};
    return d;
  }
  function choose(n, pass, ...choice) {
    const part = d.rows[n].parts.find((p) => p.scored);
    Object.assign(part, {
      choice,
      values: choice.map((i) => part.options[i - 1]),
      pass,
    });
  }
  if (person !== "A") {
    choose(67, true, 1, 2);
    choose(101, true, 1, 4);
    d.levels.E1 = "B";
  }
  if (person === "B") {
    choose(1, false, 2);
    choose(21, false, 1);
    choose(3, false, 1);
    choose(23, false, 2);
    d.confirm = { L1: "same", L2: "same" };
    d.levels.L2 = "A";
  }
  if (person === "C") {
    choose(55, false, 1, 2);
    choose(89, false, 2, 3);
    d.confirm.M4 = "same";
    d.levels.M4 = "A";
  }
  return d;
}

// A sheet carries its area letter, while each activity has a skill code such as L2.
const domainLabels = {
  L: "언어",
  S: "시공간 지각력",
  O: "지남력",
  M: "기억력",
  A: "주의력",
  E: "집행기능",
};
export const domainLabel = (code) => domainLabels[code?.[0]];
export const areas = {
  L: "말 이해하고 표현하기",
  S: "위치와 방향 찾기",
  O: "시간과 장소 알아보기",
  M: "보고 기억하기",
  A: "집중해서 찾기",
  E: "계획하고 순서 정하기",
};
export const levels = { A: "쉬움", B: "보통", C: "도전" };
export const labels = {
  L1: "부탁대로 물건 고르기",
  L2: "도구와 쓰임 연결하기",
  L3: "물건 이름 말하기",
  L4: "부탁하는 말 하기",
  L5: "빠진 정보 묻기",
  L6: "같은 종류의 이름 말하기",
  S1: "기준에서 자리 찾기",
  S2: "칸 사이 거리 비교하기",
  S3: "방향 따라 움직이기",
  S4: "조건을 보고 배치하기",
  O1: "시간대 확인하기",
  O2: "현재 위치 찾기",
  O3: "사람의 역할 알아보기",
  O4: "지금 할 일 찾기",
  M1: "바로 떠올리기",
  M2: "순서 거꾸로 놓기",
  M3: "잠시 뒤 떠올리기",
  M4: "봤던 그림 찾기",
  M5: "신호에 맞춰 행동하기",
  A1: "같은 것만 모으기",
  A2: "끝까지 살피기",
  A3: "보면서 소리 듣기",
  A4: "기준을 바꿔 읽기",
  E1: "준비물 고르기",
  E2: "순서대로 놓기",
  E3: "금지 표시 걸러내기",
  E4: "기준을 바꿔 나누기",
};
export const weeksFor = (sheets, code) =>
  sheets.filter((s) => s.items.some((i) => i.code === code)).map((s) => s.week);
const basic = Object.fromEntries(
  skillCodes.map((k) => [k, { need: 0, level: "B" }]),
);
const standard = scheduleSheets(
  basic,
  allocateUnits([0, 0, 0, 0, 0, 0], [3, 3, 3, 3, 3, 4]),
).groups;
export const standardWeeks = (code) =>
  standard.flatMap((g, i) =>
    g.codes.includes(code) ? [1 + Math.floor(i / 2)] : [],
  );
export function checkPlan(r) {
  const list = r.sheets.flatMap((s) => s.items);
  return (
    !r.pending.length &&
    r.sheets.length === 24 &&
    new Set(list.map((i) => i.id)).size === 72 &&
    r.sheets.every(
      (s, i) =>
        s.week === 1 + Math.floor(i / 2) &&
        s.slot === 1 + (i % 2) &&
        s.items.length === 3 &&
        s.items.every(
          (a) =>
            a.prompt &&
            a.view?.length &&
            a.answer &&
            r.lookup[a.code]?.level === a.level,
        ),
    ) &&
    r.area.every(
      (a) => r.sheets.filter((s) => s.area === a.a).length === a.units,
    )
  );
}
export function schedule(session, report) {
  const history = new Map(),
    done = new Set();
  for (const record of session.practice ?? []) {
    if (!record.activity) continue;
    history.set(record.activity, record);
    if (["혼자 완료", "도움 후 완료"].includes(record.status))
      done.add(record.activity);
  }
  const items = report.sheets.flatMap((s) =>
    s.items.map((i) => {
      const activity = report.pending.length
        ? null
        : [session.practiceEpoch ?? 0, s.week, s.slot, i.id].join("/");
      return {
        ...i,
        week: s.week,
        slot: s.slot,
        activity,
        finished: done.has(activity),
        last: history.get(activity),
        outcome: session.journal?.[i.id],
        source: s.week + "주차 " + s.slot + "장",
      };
    }),
  );
  const remaining = items.filter((i) => !i.finished);
  const paused = remaining
    .filter((i) => i.last?.status === "다음에 계속")
    .sort((a, b) => b.last.at.localeCompare(a.last.at));
  return {
    items,
    completed: items.length - remaining.length,
    next:
      paused[0] ?? remaining.find((i) => !i.last) ?? remaining[0] ?? items[0],
  };
}
