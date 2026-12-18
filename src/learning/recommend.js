import bank from "./pictures.json" with { type: "json" };

export const stages = ["", "쉬움", "보통", "도전"];
export const guidance = {
  L1: "가져올 것과 두고 올 것을 나눠 보세요.",
  L2: "이 물건을 언제 쓰는지 떠올려 보세요.",
  L3: "물건의 쓰임을 말한 다음 이름을 떠올려 보세요.",
  L4: "상대에게 무엇을 부탁하려는지 먼저 생각해 보세요.",
  L5: "상대가 알려주지 않은 조건이 무엇인지 짚어 보세요.",
  L6: "집 안이나 시장을 떠올리면 이름을 찾기 쉬워요.",
  S1: "기준이 되는 물건부터 찾아 손으로 짚어 보세요.",
  S2: "양쪽 물건을 하나씩 짚고 그 사이를 보세요.",
  S3: "출발점에 손을 놓고 한 칸씩 움직여 보세요.",
  S4: "길의 시작과 끝이 모두 이어지는지 확인해 보세요.",
  O1: "요일과 시각을 알려 주는 표시를 먼저 찾아보세요.",
  O2: "지금 있는 곳을 알려 주는 물건이나 글자를 찾아보세요.",
  O3: "어떤 일을 맡은 사람인지 생각해 보세요.",
  O4: "지금 하는 일과 다음에 할 일을 나눠 보세요.",
  M1: "그림 이름을 소리 내어 말한 후 가려 보세요.",
  M2: "본 순서를 천천히 되짚고 어느 자리를 묻는지 확인하세요.",
  M3: "먼저 기억할 낱말의 종류를 떠올려 보세요.",
  M4: "처음 봤던 그림의 이름을 떠올리고 보기와 대조해 보세요.",
  M5: "약속한 신호가 무엇인지 다시 한 번 말해 보세요.",
  A1: "찾아야 할 특징만 하나씩 확인해 보세요.",
  A2: "한 줄을 끝까지 본 뒤 다음 줄로 넘어가세요.",
  A3: "찾을 그림과 들을 신호를 각각 먼저 확인하세요.",
  A4: "아랫줄로 옮겨 갈 때 찾을 대상도 바꿔 보세요.",
  E1: "할 일을 하나씩 짚고 그 일에 필요한 물건을 골라 보세요.",
  E2: "가장 먼저 할 일을 정하고 다음 일을 이어 보세요.",
  E3: "가위표가 있는 물건부터 손으로 가려 보세요.",
  E4: "처음 기준을 내려놓고 새 기준만 말해 보세요.",
};

// These skills have no equivalent in the supplied multiple-choice bank.
export const guided = {
  L3: [
    "생활 도구 이름 말하기",
    "빗과 수건을 한 개씩 보여 주세요. 쓰임을 말한 뒤 물건의 이름을 말해 보도록 합니다.",
    "이름이 떠오르지 않으면 첫소리를 알려 주세요.",
  ],
  L6: [
    "채소 이름 이어 말하기",
    "시장에서 볼 수 있는 채소를 서로 다른 세 가지로 말해 보세요.",
    "잎채소처럼 범위를 좁혀 주세요. 같은 이름은 한 번만 셉니다.",
  ],
  M1: [
    "가린 물건 바로 말하기",
    "컵과 연필을 보여 주고 이름을 확인하세요. 두 물건을 가린 직후 무엇을 봤는지 물어보세요.",
    "어려우면 한 가지부터 다시 시작하세요.",
  ],
  M3: [
    "잠시 뒤 장보기 목록 떠올리기",
    "“무와 포도”를 따라 말하도록 하세요. 잠시 날씨 이야기를 나눈 뒤 살 물건을 다시 물어보세요.",
    "먼저 스스로 떠올릴 시간을 주세요. 필요하면 채소와 과일이라는 단서를 주세요.",
  ],
  M5: [
    "신호에 맞춰 약속 지키기",
    "“제가 손뼉을 치면 탁자를 짚어 주세요.”라고 약속하세요. 다른 이야기를 나누다 손뼉을 한 번 쳐 주세요.",
    "신호를 확인했는지 살피고 필요하면 약속을 다시 알려 주세요.",
  ],
  A3: [
    "그림과 소리를 함께 살피기",
    "종이에 원과 별을 섞어 그리세요. 별을 하나씩 짚으면서 손뼉 소리가 들리면 손을 들도록 합니다.",
    "별 찾기와 소리 듣기를 따로 연습한 다음 합쳐 보세요.",
  ],
};

export function recommend(
  code,
  level,
  records = [],
  outcome,
  source,
  activity,
) {
  const choices = bank.filter((q) => q.skill === code);
  const recent = records.filter(
    (r) => r.skill === code && r.status !== "건너뜀",
  );
  const last = recent.at(-1);
  const assigned = { A: 1, B: 2, C: 3 }[level];
  const needsHelp = outcome === "도움 후 완료" || outcome === "다음에 계속";
  const retry = !outcome && last && last.status === "도움 후 완료";
  const wanted = assigned || 1;
  let target = wanted;
  let action = "같은 기능 연습";
  if (needsHelp) {
    target = Math.max(1, wanted - 1);
    action =
      outcome === "다음에 계속" ? "한 단계씩 이어서 연습" : "단서와 함께 복습";
  } else if (outcome === "건너뜀") {
    action = "부담 없이 다시 시작";
  } else if (retry && last.level) {
    target = Math.max(1, Math.min(wanted, last.level - 1));
    action = "다시 연습";
  } else if (last || outcome === "혼자 완료") {
    action = "다른 장면에 적용";
    if (
      choices
        .filter((q) => q.level === wanted)
        .every((q) =>
          recent.some((r) => r.id === q.id && r.status === "혼자 완료"),
        ) &&
      choices.some((q) => q.level === wanted) &&
      choices.some((q) => q.level === wanted + 1)
    )
      target = wanted + 1;
  }
  // Never fill a missing skill with a different one in the same domain.
  const score = (q) =>
    Math.abs(q.level - target) * 100 + (q.level > target ? 10 : 0);
  choices.sort(
    (a, b) =>
      score(a) - score(b) ||
      recent.findLastIndex((r) => r.id === a.id) -
        recent.findLastIndex((r) => r.id === b.id),
  );
  const previous = records.findLast((r) =>
    activity ? r.activity === activity : !r.activity && r.skill === code,
  );
  const resume =
    previous?.status === "다음에 계속" && previous.outcome === outcome
      ? previous
      : null;
  const q = choices.find((q) => q.id === resume?.id) ?? choices[0];
  if (q && recent.some((r) => r.id === q.id)) action = "같은 문제 복습";
  if (!q) action = "진행자와 함께 연습";
  const missing = assigned && !choices.some((q) => q.level === assigned);
  return {
    code,
    choices,
    q,
    action,
    missing,
    assigned,
    source,
    outcome,
    activity,
    resume,
    showHint: resume
      ? resume.hint || resume.first !== null
      : needsHelp || retry,
    level,
  };
}
