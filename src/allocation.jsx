import {
  activityBank,
  sampleProfiles,
  questions,
  samplePlans,
} from "./fixtures.jsx";
const domainCodes = "LSOMAE";
const skillCodes = Object.keys(sampleProfiles[0]);
const skillNames = Object.fromEntries(
  questions
    .filter((C) => C.visit === 1 && C.role === "목표")
    .map((C) => [C.code, C.skill]),
);
const planGroups = sampleProfiles.map((C) =>
  [...domainCodes].map((I) =>
    skillCodes
      .filter((w) => w[0] === I && C[w].need === 1)
      .map((w) => skillNames[w]),
  ),
);
const nC = {
  day: "2026-12-14",
  task: "67",
  action: "선택 확정",
  help: false,
  answer: ["우산", "우비"],
  checks: ["우산", "장바구니"],
};
function localDate(C = new Date()) {
  return new Date(C.getTime() - C.getTimezoneOffset() * 6e4)
    .toISOString()
    .slice(0, 10);
}
function allocateUnits(C, I, w = 24) {
  if (
    C.length !== 6 ||
    I.length !== 6 ||
    I.reduce((b, e) => b + e, 0) !== 19 ||
    C.some(
      (b, e) =>
        !Number.isInteger(b) || b < 0 || b > I[e] || ![3, 4].includes(I[e]),
    )
  )
    throw Error("INCOMPLETE");
  const M = C.map((b, e) => 12 + (12 * b) / I[e]),
    G = M.reduce((b, e) => b + e, 0),
    h = M.map((b) => Math.floor((w * b) / G)),
    a = w - h.reduce((b, e) => b + e, 0);
  return (
    M.map((b, e) => ({
      i: e,
      w: b,
      r: (w * b) % G,
    }))
      .sort((b, e) => e.r - b.r || e.w - b.w || b.i - e.i)
      .slice(0, a)
      .forEach(({ i }) => h[i]++),
    {
      weights: M.map((b) => b / 12),
      units: h,
    }
  );
}
function isDate(C) {
  return (
    typeof C == "string" &&
    /^\d{4}-\d\d-\d\d$/.test(C) &&
    Number.isFinite(Date.parse(C)) &&
    new Date(C).toISOString().slice(0, 10) === C
  );
}
function compareAttempts(C, I) {
  const w = (M) => ({
    need: null,
    reason: M,
  });
  if (
    !C ||
    !I ||
    !isDate(C.day) ||
    !isDate(I.day) ||
    C.day >= I.day ||
    !C.scene ||
    !I.scene ||
    C.scene === I.scene
  )
    return w("다른 날의 새 장면이 필요합니다.");
  if (C.code !== I.code || !skillNames[C.code])
    return w("비교할 기능이 다릅니다.");
  for (const M of [C, I]) {
    if (
      !M.done ||
      M.actor !== "본인" ||
      !M.delivered ||
      !M.access ||
      M.exposed ||
      !M.comparable
    )
      return w("중단 또는 제시 조건, 선택 주체를 확인해 주세요.");
    if (M.code === "M5" && M.signal !== true)
      return w("신호 전달을 확인하지 못했습니다.");
    if (M.code === "L5" && !M.expression)
      return w("질문 여부를 확인할 표현 기록이 필요합니다.");
    if (M.check !== true || M.checkHelp)
      return w(
        "한 가지씩 물었을 때 두 용도를 모두 확인하지 못했거나 비교에 도움을 받았습니다.",
      );
    if (![0, 1, 2, 3, 4, 5].includes(M.h) || M.replayTarget)
      return w("안내와 기억 자극의 재생을 구분해 주세요.");
  }
  return C.h >= 3 || I.h >= 3
    ? C.h === 3 &&
      I.h === 3 &&
      C.cue &&
      C.cue === I.cue &&
      C.goal === true &&
      I.goal === true
      ? {
          ...w("같은 단서를 두 번 사용했습니다. 담당자 검토가 필요합니다."),
          review: 1,
        }
      : w("도움을 받은 선택입니다. 다른 장면에서 다시 확인해 주세요.")
    : C.goal === true && I.goal === true
      ? {
          need: 0,
          reason: "",
        }
      : C.goal === false && I.goal === false && C.error && C.error === I.error
        ? {
            need: 1,
            reason: "",
          }
        : w("두 날에 같은 선택 양상이 확인되지 않았습니다.");
}
function $M(C, I) {
  const w = I
      ? ["모자", "양산", "돗자리", "주걱"]
      : ["우산", "우비", "장바구니", "손거울"],
    M = C == null ? void 0 : C.answer,
    G =
      Array.isArray(M) &&
      M.length === 2 &&
      M[0] !== M[1] &&
      M.every((h) => w.includes(h));
  return {
    code: "E1",
    day: C == null ? void 0 : C.day,
    scene: C == null ? void 0 : C.task,
    done:
      (C == null ? void 0 : C.action) === "선택 확정" &&
      C.task === (I ? "101" : "67") &&
      G,
    actor: (C == null ? void 0 : C.actor) ?? "본인",
    delivered: (C == null ? void 0 : C.delivered) !== false,
    access: (C == null ? void 0 : C.access) !== false,
    exposed: C == null ? void 0 : C.exposed,
    comparable: !(C != null && C.interrupted),
    check:
      Array.isArray(C == null ? void 0 : C.checks) &&
      C.checks.join("/") === (I ? "양산/돗자리" : "우산/장바구니"),
    checkHelp: C == null ? void 0 : C.checkHelp,
    h: C != null && C.help ? 3 : ((C == null ? void 0 : C.h) ?? 0),
    goal: G && M.includes(w[2]) && M.some((h) => w.slice(0, 2).includes(h)),
    error:
      G && M.every((h) => w.slice(0, 2).includes(h)) ? "MISSING_SECOND" : null,
  };
}
function hw(C, I = nC) {
  const w = compareAttempts($M(I, 0), $M(C, 1));
  return w.need === 1
    ? ""
    : w.reason || "유지 후보입니다. 별도 편성을 검토해 주세요.";
}
function Xa(C) {
  return !C.confirmed || C.demo
    ? null
    : C.independent
      ? C.extra
        ? "C"
        : "B"
      : C.singleCue
        ? "A"
        : null;
}
function checkProfile(C, I = false) {
  const w = skillCodes.filter((G) => {
    var a;
    const h = C[G];
    return (
      !(h != null && h.confirmed) ||
      ![0, 1].includes(h.need) ||
      !["A", "B", "C"].includes(h.level) ||
      !h.level_ref ||
      ((a = h.proof) == null ? void 0 : a.join()) !==
        sampleProfiles[0][G].proof.join() ||
      (I && h.level !== sampleProfiles[0][G].level && !h.change_approved)
    );
  });
  if (w.length)
    return {
      missing: w,
    };
  const M = [...domainCodes].map(
    (G) => skillCodes.filter((h) => h[0] === G && C[h].need).length,
  );
  return {
    focus: M,
    ...allocateUnits(M, [3, 3, 3, 3, 3, 4], I ? 12 : 24),
  };
}
function validatePlan(
  C,
  I,
  w = domainCodes,
  M = activityBank,
  G = sampleProfiles[0],
  h = false,
  a = activityBank,
) {
  var i, n, Y, x, U;
  if (
    !Array.isArray(C) ||
    C.length !== 24 ||
    w !== domainCodes ||
    (I == null ? void 0 : I.length) !== 6
  )
    return "24단위 구성 확인";
  const b = new Set(),
    e = new Set();
  for (let l = 0; l < 24; l++) {
    const c = C[l],
      V = 1 + Math.floor(l / 2) + "주 " + (1 + (l % 2)) + "단위";
    if (
      !c ||
      !domainCodes.includes(c.area) ||
      (l % 2 && C[l - 1].area === c.area) ||
      ((i = c.items) == null ? void 0 : i.length) !== 3
    )
      return V + " 영역 확인";
    const H = new Set(),
      K = new Set();
    for (const W of c.items) {
      const j = M[W == null ? void 0 : W.id],
        z = a[W == null ? void 0 : W.id];
      if (
        !j ||
        !z ||
        !((n = j.prompt) != null && n.trim()) ||
        !((Y = j.guide) != null && Y.trim()) ||
        !((x = j.title) != null && x.trim()) ||
        j.version !== j.guideVersion ||
        [
          "code",
          "name",
          "method",
          "level",
          "source",
          "prompt",
          "guide",
          "title",
          "version",
        ].some((L) => j[L] !== z[L])
      )
        return V + " 원고 확인 " + ((W == null ? void 0 : W.id) ?? "");
      if (
        j.code[0] !== c.area ||
        j.name !== W.name ||
        j.level !== W.level ||
        j.method !== W.method ||
        j.name !== skillNames[j.code] ||
        ((U = (h && l < 12 ? sampleProfiles[0] : G)[j.code]) == null
          ? void 0
          : U.level) !== j.level
      )
        return V + " 기능과 단계 확인 " + j.id;
      if (b.has(j.id) || e.has(j.source) || H.has(j.method) || K.has(j.code))
        return V + " 중복 " + j.id;
      (b.add(j.id), e.add(j.source), H.add(j.method), K.add(j.code));
    }
  }
  return I.every(
    (l, c) => C.filter((V) => V.area === domainCodes[c]).length === l,
  )
    ? ""
    : "배정 수량 불일치";
}
const isValidPlan = (...C) => validatePlan(...C) === "";
function m2(C = 0, I = {}, w = {}, M = activityBank) {
  const G = samplePlans[C],
    h = sampleProfiles[C],
    a = C ? 12 : 0,
    b = checkProfile(h, !!C).units.map(
      (x, U) =>
        x + G.slice(0, a).filter((l) => l.area === domainCodes[U]).length,
    ),
    e = [],
    i = new Set(),
    n = G.map((x, U) => {
      const l = Math.floor(U / 2) + 1;
      return {
        area: x.area,
        items: x.items.map((c) => {
          const V = l + "-" + (U % 2) + c.id;
          if (I[V])
            if (U < a || c.id !== "E1-A-01") e.push("교체 불가 " + c.id);
            else return (i.add(V), M["E1-A-91"]);
          if (U < a) return c;
          if (
            (w.silent && c.method === "말하기") ||
            (w.noWrite && c.method === "순서 쓰기") ||
            (w.exclude && c.id === "L1-B-01")
          ) {
            const K = Object.values(M).find(
              (W) =>
                W.source === c.id && W.id !== c.id && W.method !== "말하기",
            );
            return (K || e.push(l + "주 대체 원고 부족 " + c.id), K || c);
          }
          return c;
        }),
      };
    });
  Object.keys(I).some((x) => I[x] && !i.has(x)) && e.push("교체 이력 확인");
  const Y = validatePlan(n, b, domainCodes, M, h, !!C);
  return (
    Y && e.push(Y),
    {
      blocks: n,
      issues: e,
      units: b,
      ready: !e.length,
      release: false,
    }
  );
}
function _a(C) {
  return C.code !== "M5"
    ? [
        {
          stage: "활동",
          text: C.prompt,
        },
      ]
    : [
        {
          stage: "시작 전에만 안내",
          text: C.prompt,
        },
        {
          stage: "중간 활동",
          text: "약속을 가리고 다른 활동을 진행합니다.",
        },
        {
          stage: "마지막 신호",
          text:
            ["종", "햇님", "시계", "다리", "찻잔"][Number(C.id.slice(-2)) - 1] +
            " 그림",
        },
      ];
}
function $a(C, I = {}, w = activityBank) {
  const M = checkProfile(C);
  if (M.missing)
    return {
      error: "근거 확인 필요 " + M.missing.join(", "),
    };
  const { groups: G, counts: h, error: a } = scheduleSheets(C, M);
  if (a)
    return {
      error: a,
    };
  const b = new Set(I.exposed || []),
    e = [],
    i = Object.fromEntries(
      skillCodes.map((U) => [
        U,
        Object.values(w).filter(
          (l) =>
            l.code === U &&
            l.level === C[U].level &&
            l.guide &&
            l.prompt &&
            l.guideVersion === l.version &&
            !b.has(l.source) &&
            !(I.silent && l.method === "말하기") &&
            !(I.noWrite && l.method === "순서 쓰기") &&
            (!I.live || l.status === "approved"),
        ),
      ]),
    );
  for (const U of skillCodes) {
    const l = new Set(i[U].map((c) => c.source)).size;
    h[U] > l &&
      e.push(U + " " + C[U].level + " 필요 " + h[U] + "개 / 보유 " + l + "개");
  }
  if (e.length)
    return {
      error: e.join("　"),
      counts: h,
    };
  let n = 0;
  function Y(U) {
    if (U === 72) return true;
    if (++n > 5e4) return false;
    const l = G[Math.floor(U / 3)];
    for (const c of i[l.codes[U % 3]])
      if (!(b.has(c.source) || l.items.some((V) => V.method === c.method))) {
        if ((l.items.push(c), b.add(c.source), Y(U + 1))) return true;
        if ((l.items.pop(), b.delete(c.source), n > 5e4)) return false;
      }
    return false;
  }
  if (!Y(0))
    return {
      error: n > 5e4 ? "탐색 한도 도달" : "응답 방법 조합 부족",
    };
  const x = validatePlan(
    G,
    M.units,
    domainCodes,
    w,
    C,
    false,
    I.registry || activityBank,
  );
  return x
    ? {
        error: x,
      }
    : {
        groups: G,
        counts: h,
      };
}
// Keep the 24-sheet quotas. Introduce each priority domain before repeating it.
function scheduleSheets(profile, { units, weights }) {
  const weeks = 12;
  const used = units.map(() => 0);
  const pairs = [];
  const priority = (index) => (used[index] === 0 ? weights[index] - 1 : 0);

  for (let week = 1; week <= weeks; week++) {
    const remaining = units.map((total, index) => total - used[index]);
    const candidates = [];
    for (let i = 0; i < units.length; i++) {
      for (let j = i + 1; j < units.length; j++) {
        const pair = [i, j];
        // Reserve enough distinct future weeks for each remaining sheet.
        if (
          pair.some((index) => remaining[index] <= 0) ||
          remaining.some(
            (count, index) =>
              count - Number(pair.includes(index)) > weeks - week,
          )
        )
          continue;

        const due = pair.reduce(
          (sum, index) => sum + week * units[index] - weeks * used[index],
          0,
        );
        const repeats = pairs.filter(
          (previous) => previous[0] === i && previous[1] === j,
        ).length;
        const consecutive = pair.filter((index) =>
          pairs.at(-1)?.includes(index),
        ).length;
        candidates.push({
          pair,
          priority: priority(i) + priority(j),
          balance: 4 * due - 12 * (3 * repeats + consecutive),
          remaining: remaining[i] + remaining[j],
        });
      }
    }
    candidates.sort(
      (a, b) =>
        b.priority - a.priority ||
        b.balance - a.balance ||
        b.remaining - a.remaining,
    );
    if (!candidates.length) return { error: "주차 조합 확인" };
    const { pair } = candidates[0];
    pairs.push(pair);
    pair.forEach((index) => used[index]++);
  }

  const counts = Object.fromEntries(skillCodes.map((code) => [code, 0]));
  const groups = pairs.flatMap((pair) =>
    [...pair]
      .sort((a, b) => weights[b] - weights[a])
      .map((index) => {
        const area = domainCodes[index];
        const codes = skillCodes
          .filter((code) => code[0] === area)
          .sort(
            (a, b) =>
              counts[a] * (1 + profile[b].need) -
                counts[b] * (1 + profile[a].need) ||
              profile[b].need - profile[a].need ||
              a.localeCompare(b),
          )
          .slice(0, 3);
        codes.forEach((code) => counts[code]++);
        return { area, codes, items: [] };
      }),
  );
  return { groups, counts };
}
export {
  domainCodes,
  skillCodes,
  skillNames,
  planGroups,
  nC,
  localDate,
  allocateUnits,
  compareAttempts,
  hw,
  Xa,
  checkProfile,
  isValidPlan,
  m2,
  _a,
  $a,
  scheduleSheets,
};
