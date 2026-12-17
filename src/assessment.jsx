import { questions } from "./fixtures.jsx";
import { skillCodes } from "./allocation.jsx";
const questionsByNumber = Object.fromEntries(questions.map((C) => [+C.id, C]));
const domainNames = [
  "언어기능",
  "시공간기능",
  "지남력",
  "기억력",
  "주의력",
  "집행기능",
];
const scenarios = [
  ["장보기와 외출", "E1 E2 E3 L1 L2 L5"],
  ["집 안과 동네", "O1 O2 O4 S1 S2 S4"],
  ["기억과 놀이", "M5 M2 M4 A1 A2 A4 E4"],
  ["더 살펴보기", "M3 L3 L4 L6 M1 O3 S3 A3"],
];
function buildSessions(C = false) {
  return [1, 2].flatMap((I) =>
    scenarios.slice(0, C ? 4 : 3).map(([w, M], G) => {
      const h = I + "-" + G;
      let a = M.split(" ").flatMap((b) =>
        questions
          .filter((e) => e.code === b && e.visit === I)
          .map((e) => +e.id),
      );
      if (G === 3) {
        const [b, e, ...i] = a;
        a = [e, ...i.slice(0, 4), b, ...i.slice(4)];
      }
      return {
        day: I,
        g: G,
        name: w,
        key: h,
        q: a,
      };
    }),
  );
}
const ik = (C) => (Array.isArray(C) ? C : C.split(" "));
const gA = (C, I, w = {}) => ({
  opt: ik(C),
  ok: [[I]],
  ...w,
});
const gS = (C, I, w = {}) => ({
  opt: ik(C),
  ok: [I],
  multi: true,
  ...w,
});
const QE = (C, I) => ({
  pictures: ik(C),
  title: I,
  intro: true,
});
const vA = (C = [], I = {}) => ({
  pictures: ik(C),
  speech: true,
  ...I,
});
const BE = (C, I, w = "있어요 없어요") =>
  ik(C).map((M, G) =>
    gA(w, +I[G], {
      text: true,
      pictures: [M],
    }),
  );
const Aw = (C) =>
  C === 1
    ? gS("우산 장바구니 손거울 우비", [1, 2], {
        ok: [
          [1, 2],
          [2, 4],
        ],
        labels: true,
        max: 2,
      })
    : gS("모자 양산 주걱 돗자리", [1, 4], {
        ok: [
          [1, 4],
          [2, 4],
        ],
        labels: true,
        max: 2,
      });
const questionOptions = {
  1: gA("민양말 점양말", 1),
  2: gA("민양말 점양말", 2),
  3: gA("시계 숟가락 우산", 3),
  4: gA("시계 숟가락 우산", 2, {
    pictures: ["숟가락"],
  }),
  5: vA("열쇠"),
  6: gA("연필 열쇠 종", 2),
  7: vA("점양말 줄양말", {
    match: "점양말",
  }),
  8: vA("줄양말"),
  9: vA("작은컵 큰컵"),
  10: gA("큰컵 작은컵", 2),
  11: vA(),
  12: vA("사과 포도 바나나"),
  13: gA("별 원 컵 세모 네모", 1, {
    grid: "cross",
  }),
  14: gA("세모 컵 네모 별 원", 2, {
    grid: "cross",
  }),
  15: gA("세모 원 별 원 네모 하트", 3, {
    grid: "strip",
  }),
  16: gA("별 네모 하트 원 세모 마름모", 5, {
    grid: "strip",
  }),
  19: gA("높음 내리막 낮음", 2, {
    gap: 1,
  }),
  20: gA("오르막 내리막 높음", 3, {
    pictures: ["높음"],
  }),
  21: gA("줄양말 민양말", 2),
  22: gA("줄양말 민양말", 1),
  23: gA("빗 종 컵", 1),
  24: gA("컵 빗 종", 3, {
    pictures: ["종"],
  }),
  25: vA("가위"),
  26: gA("프라이팬 병 가위", 3),
  27: vA("점옷 줄옷", {
    match: "줄옷",
  }),
  28: vA("점옷"),
  29: vA("큰그릇 작은그릇"),
  30: gA("작은그릇 큰그릇", 1),
  31: vA(),
  32: vA("토끼 물고기 고양이"),
  33: gA("원 별 그릇 네모 세모", 5, {
    grid: "cross",
  }),
  34: gA("네모 세모 원 그릇 별", 4, {
    grid: "cross",
  }),
  35: gA("하트 별 네모 원 네모 세모", 4, {
    grid: "strip",
  }),
  36: gA("원 하트 네모 별 세모 마름모", 2, {
    grid: "strip",
  }),
  39: gA("오르막 낮음 높음", 1, {
    gap: 2,
  }),
  40: gA("높음 낮음 내리막", 2, {
    pictures: ["낮음"],
  }),
  42: gA("한낮 해돋이 밤하늘", 2),
  44: gA("거실 침실 주방", 2),
  46: gA("건네기 받기", 1, {
    handover: 1,
  }),
  47: gA("그림고르기 식사 산책 다른일", 1, {
    labels: true,
  }),
  48: gA("산책 식사 독서", 2),
  49: [
    QE("모자 배추"),
    vA([], {
      title: "방금 본 두 가지의 이름을 말씀해 주세요.",
    }),
  ],
  50: vA("모자 배추"),
  53: vA(),
  54: [
    QE("두부 비누 양파"),
    vA([], {
      title: "방금 본 세 가지를 말씀해 주세요.",
    }),
  ],
  55: [
    QE("빗 단추", "두 그림을 잘 기억해 주세요."),
    gS("단추 바늘 빗 자", [1, 3]),
  ],
  56: gS("빗 자 바늘 단추", [1, 4], {
    pictures: ["빗", "단추"],
  }),
  58: gA("봉투 나뭇잎", 1),
  59: gS("점양말 줄양말 민양말 점양말 줄양말 민양말", [2, 5]),
  60: gS("줄양말 점양말 줄양말", [1, 3]),
  61: BE("별 원 원 별 원 별 별 원", "12212112"),
  62: BE("원 별", "21"),
  67: Aw(1),
  68: [
    gA("우산 손거울", 1, {
      title: "비를 피할 물건을 하나 골라 주세요.",
    }),
    gA("손거울 장바구니", 2, {
      title: "물건을 담을 것을 고르세요.",
    }),
  ],
  69: gS("봉투봉하기 우체통 편지넣기", [3, 1, 2], {
    order: true,
    labels: true,
  }),
  70: gA("우체통 편지넣기 봉투봉하기", 2, {
    labels: true,
  }),
  71: BE("사과 사과 X사과 사과 X사과 사과", "112121", "담기 건너뛰기"),
  72: gA("사과 X사과 사과", 2),
  76: gA("한낮 해질녘 밤하늘", 1),
  78: gA("주방 현관 침실", 1),
  80: gA("받기 건네기", 2, {
    handover: 2,
  }),
  81: gA("운동 노래 종이접기 다른일", 4, {
    labels: true,
  }),
  82: gA("독서 산책 노래", 3),
  83: [
    QE("신발 당근"),
    vA([], {
      title: "방금 본 두 가지의 이름을 말씀해 주세요.",
    }),
  ],
  84: vA("신발 당근"),
  87: vA(),
  88: [
    QE("달걀 수건 오이"),
    vA([], {
      title: "방금 본 세 가지를 말씀해 주세요.",
    }),
  ],
  89: [
    QE("양초 붓", "두 그림을 잘 기억해 주세요."),
    gS("연필 양초 호루라기 붓", [2, 4]),
  ],
  90: gS("붓 연필 양초 호루라기", [1, 3], {
    pictures: ["양초", "붓"],
  }),
  92: gA("나비 깃발", 2),
  93: gS("줄장갑 민장갑 점장갑 줄장갑 민장갑 점장갑", [1, 4]),
  94: gS("점장갑 줄장갑 줄장갑", [2, 3]),
  95: BE("나뭇잎 꽃 나뭇잎 꽃 꽃 나뭇잎 꽃 나뭇잎", "21211212"),
  96: BE("꽃 나뭇잎", "12"),
  101: Aw(2),
  102: [
    gA("주걱 양산", 2, {
      title: "햇빛을 가릴 것을 하나 골라 주세요.",
    }),
    gA("돗자리 주걱", 1, {
      title: "바닥에 깔 것을 하나 골라 주세요.",
    }),
  ],
  103: gS("선물넣기 띠두르기 뚜껑닫기", [1, 3, 2], {
    order: true,
    labels: true,
  }),
  104: gA("뚜껑닫기 선물넣기 띠두르기", 1, {
    labels: true,
  }),
  105: BE("감자 X감자 감자 감자 X감자 감자", "121121", "담기 건너뛰기"),
  106: gA("X감자 감자 감자", 1),
};
for (const [C, I, w, M] of [
  [17, "원 별 네모 세모 하트", 2, 3],
  [18, "네모 하트 세모 별 원", 2, 2],
  [37, "네모 하트 원 별 세모", 3, 2],
  [38, "별 세모 네모 원 하트", 3, 3],
])
  ((questionOptions[C] = [
    gA(I, M, {
      grid: "strip",
      frame: w,
      dir: C > 20 ? "←" : "→",
    }),
  ]),
    C % 2 === 0 &&
      questionOptions[C].push(
        gA("← →", C > 20 ? 1 : 2, {
          text: true,
          title: "방금 화살표가 가리킨 쪽을 골라 주세요.",
        }),
      ));
for (const [C, I, w, M] of [
  [51, "공, 잔", "잔 책 공", [1, 3]],
  [52, "배, 꽃", "꽃 배 장갑", [2, 1]],
  [85, "빵, 별", "별 빵 곰", [1, 2]],
  [86, "문, 차", "차 집 문", [3, 1]],
])
  questionOptions[C] = [
    {
      listen: I,
    },
    gS(w, M, {
      order: true,
      max: 2,
    }),
  ];
for (const C of [57, 91]) {
  const I = C === 91,
    w = I ? "나비 깃발" : "봉투 나뭇잎";
  questionOptions[C] = [
    {
      intro: true,
      pictures: ik(w),
    },
    ...[0, 1].map((M) => ({
      opt: ik(w),
      wait: true,
      pictures: [(I ? ["달", "해"] : ["자동차", "나무"])[M]],
      title: "가운데 그림을 보고 다음으로 넘어가세요.",
    })),
    gA(w, I ? 2 : 1, {
      signal: true,
      title: "천천히 해 보세요.",
      optional: true,
    }),
  ];
}
for (const C of [65, 66, 99, 100]) {
  const I = C < 90;
  questionOptions[C] = {
    65: "141",
    66: "12",
    99: "323",
    100: "43",
  }[C].split("").map((w, M) => {
    const G = I ? ["별", "원", "원", "별"] : ["나뭇잎", "꽃", "꽃", "나뭇잎"];
    return (
      ((C === 66 && M) || (C === 100 && !M)) &&
        G.reverse().splice(0, 4, G[1], G[0], G[3], G[2]),
      gA(G, +w, {
        grid: "square",
        row: +w < 3 ? 1 : 2,
      })
    );
  });
}
for (const C of [63, 64, 97, 98]) {
  const I = C < 90,
    w = I ? ["달", "해"] : ["산", "강"],
    M = {
      63: "2112",
      64: "12",
      97: "1212",
      98: "21",
    }[C];
  ((questionOptions[C] = [...M].map((G, h) => {
    const a = I ? h === 1 || h === 2 : h === 0 || h === 3;
    return C % 2
      ? gS([...w, "종"], a ? [+G, 3] : [+G], {
          pictures: [w[G - 1]],
          signal: a,
          listenTone: true,
        })
      : gA(w, +G, {
          pictures: [w[G - 1]],
          title: "같은 그림을 골라 주세요.",
        });
  })),
    C % 2 === 0 &&
      questionOptions[C].push(
        ...[I, !I].map((G) =>
          gA("있어요 없어요", G ? 2 : 1, {
            signal: !G,
            listenTone: true,
            title: "종소리가 들렸나요?",
            text: true,
          }),
        ),
      ));
}
for (const C of [73, 74, 107, 108]) {
  const [I, w] = C < 90 ? ["컵", "접시"] : ["양말", "모자"],
    M = ["점" + I, "줄" + I, "점" + w, "줄" + w];
  questionOptions[C] = [0, 1].map((G) => {
    const h = (G ? [3, 0, 2, 1] : [0, 1, 2, 3]).map((a) => M[a]);
    return gS(
      h,
      h.flatMap((a, b) =>
        (G ? a.endsWith(I) : a.startsWith("점")) ? [b + 1] : [],
      ),
      {
        partition: true,
        alt: C % 2 === 0,
        title: G
          ? "종류가 같은 것끼리 나눠 주세요."
          : "무늬가 같은 것끼리 나눠 주세요.",
      },
    );
  });
}
const JY = {
  그림고르기: "그림 고르기",
  다른일: "다른 일",
  종이접기: "종이 접기",
  선물넣기: "선물 넣기",
  띠두르기: "띠 두르기",
  뚜껑닫기: "뚜껑 닫기",
  편지넣기: "편지 넣기",
  봉투봉하기: "봉투 봉하기",
  우체통: "우체통에 넣기",
};
function getQuestion(C, I = {}) {
  const w = questionsByNumber[C];
  let M = questionOptions[C];
  if (!M) {
    const G = {
        O1: "time",
        O2: "place",
        O3: "who",
      }[w.code],
      h = w.stimulus.split(" / ");
    M = gA(h, h.indexOf(I[G]) + 1, {
      text: true,
      context: G,
    });
  }
  return (Array.isArray(M) ? M : [M]).map((G) => ({
    title: w.prompt,
    ...G,
  }));
}
function checkAnswer(C, I) {
  return C.speech ||
    C.intro ||
    C.wait ||
    C.listen ||
    (C.context && !C.ok[0][0]) ||
    !I.length
    ? null
    : C.ok.some((w) =>
        C.order
          ? I.join() === w.join()
          : I.length === w.length && I.every((M) => w.includes(M)),
      ) ||
        !!(
          C.partition &&
          I.length === 2 &&
          I.every((w) => !C.ok[0].includes(w))
        );
}
const tY = {
  L1: "옷장 정리",
  L2: "생활 도구",
  L3: "물건 이름",
  L4: "옷 가게",
  L5: "손님맞이",
  L6: "이름 떠올리기",
  S1: "찬장 정리",
  S2: "무늬 띠",
  S3: "작은 창",
  S4: "길 잇기",
  O1: "하루의 시간",
  O2: "지금 있는 곳",
  O3: "함께하는 사람",
  O4: "지금 하는 일",
  M1: "잠깐 본 그림",
  M2: "심부름",
  M3: "장바구니",
  M4: "가방 속 물건",
  M5: "잠깐의 약속",
  A1: "빨래 정리",
  A2: "그림 확인",
  A3: "그림과 소리",
  A4: "화살표 따라가기",
  E1: "외출 준비",
  E2: "일의 순서",
  E3: "가게에서 담기",
  E4: "다시 정리하기",
};
const QY = {
  L1: "빨간 수건 말고 다른 수건을 고른다.",
  L2: "바닥을 쓸 도구를 고른다.",
  L5: "두 종류의 차가 있을 때 원하는 종류를 되묻는다.",
  S1: "액자 왼쪽의 그림을 찾는다.",
  S2: "화분 두 개 사이의 물건을 고른다.",
  S4: "빈칸을 채워 담장 무늬를 연결한다.",
  O1: "지금의 시간대를 다른 보기에서 찾는다.",
  O2: "다른 방문 장소를 실제 환경에 맞춰 표현한다.",
  O4: "방금 시작한 활동을 다른 그림에서 찾는다.",
  M2: "“연, 돌”을 들은 뒤 나중 항목부터 짚는다.",
  M4: "수박과 부채를 보고 가린 뒤 여러 물건에서 찾는다.",
  M5: "두 활동 뒤 북소리가 나면 손을 든다.",
  A1: "꽃무늬 손수건만 고른다.",
  A2: "새 그림을 한 장씩 보며 새가 있는지 끝까지 답한다.",
  A4: "화살표에 맞춰 윗줄과 아랫줄의 달을 번갈아 찾는다.",
  E1: "나들이에서 물 마시기와 기록하기에 필요한 두 물건을 챙긴다.",
  E2: "차를 끓여 잔에 따르는 순서로 카드를 놓는다.",
  E3: "금지 표시가 없는 귤만 담는다.",
  E4: "단추를 크기로 나눈 뒤 색으로 다시 나눈다.",
};
function BY(C, I) {
  const w = C.rows[I];
  if (!w || w.skipped || w.invalid || w.help || w.changedDay) return null;
  if (w.parts.some((G) => G.speech))
    return (
      {
        yes: true,
        no: false,
      }[C.verdict[I]] ?? null
    );
  const M = w.parts.filter((G) => G.scored);
  return !M.length || M.some((G) => G.pass === null)
    ? null
    : M.every((G) => G.pass);
}
function evaluateSkill(C, I) {
  const M = questions
      .filter((Y) => Y.code === I)
      .sort((Y, x) => Y.visit - x.visit || +Y.id - +x.id)
      .map((Y) => +Y.id),
    G = M.map((Y) => BY(C, Y));
  let h = "",
    a = null;
  const [b, e, i, n] = M.map((Y) => C.rows[Y]);
  if (M.some((Y) => !C.rows[Y])) h = "남은 활동이 있어요";
  else if (
    M.some((Y) => {
      var x;
      return (x = C.rows[Y].context) == null ? void 0 : x.sim;
    })
  )
    h = "다른 날의 기록 필요";
  else if (M.some((Y) => C.rows[Y].skipped)) h = "건너뛴 문항이 있어요";
  else if (
    M.some((Y) => C.rows[Y].help || C.rows[Y].invalid || C.rows[Y].changedDay)
  )
    h = "도움 또는 제시 조건 확인";
  else if (G.includes(null)) h = "응답 확인 필요";
  else if (b.date !== e.date || i.date !== n.date) h = "두 장면의 날짜 확인";
  else if (b.date >= i.date) h = "다른 날의 기록 필요";
  else if (!G[1] || !G[3]) h = "비교 행동 다시 확인";
  else if (G[0] && G[2]) a = 0;
  else if (!G[0] && !G[2]) {
    const Y = (x) => {
      var U, l;
      return (l = (U = x.parts[0]) == null ? void 0 : U.values) == null
        ? void 0
        : l.slice().sort().join("/");
    };
    (I === "E1" && Y(b) === "우비/우산" && Y(i) === "모자/양산") ||
    C.confirm[I] === "same"
      ? (a = 1)
      : (h = "두 날의 어려움 대조 필요");
  } else h = "날짜별 수행이 달라요";
  return (
    C.confirm[I] === "hold" && ((a = null), (h = "담당자 보류")),
    a !== null && (h = a ? "중점 후보" : "유지 후보"),
    {
      need: a,
      reason: h,
      nums: M,
      vals: G,
      code: I,
      level: C.levels[I] || "",
      canReview: h === "두 날의 어려움 대조 필요",
    }
  );
}
function buildProfile(C) {
  return Object.fromEntries(
    skillCodes.map((I) => {
      const w = evaluateSkill(C, I);
      return [
        I,
        {
          proof: w.nums.map((M) => String(M).padStart(2, "0")),
          confirmed: w.need !== null,
          level: w.level,
          need: w.need,
          level_ref: w.level ? "추가활동-" + I + "-" + w.level : null,
        },
      ];
    }),
  );
}
export {
  questionsByNumber,
  domainNames,
  buildSessions,
  JY,
  getQuestion,
  checkAnswer,
  tY,
  QY,
  evaluateSkill,
  buildProfile,
};
