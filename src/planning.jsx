import {
  domainCodes,
  skillCodes,
  skillNames,
  allocateUnits,
  checkProfile,
  scheduleSheets,
} from "./allocation.jsx";
import {
  questionsByNumber,
  evaluateSkill,
  buildProfile,
} from "./assessment.jsx";
const IY = [
  [
    "동네 소식을 전해요",
    "산책 모임",
    "우편함",
    "전화기",
    "편지 받기",
    "오후 3시",
    "공원",
  ],
  [
    "하루를 준비해요",
    "아침 체조",
    "시계",
    "거울",
    "시각 확인",
    "오전 8시",
    "마당",
  ],
  [
    "시장을 둘러봐요",
    "장보기",
    "저울",
    "지갑",
    "무게 재기",
    "오전 10시",
    "시장 입구",
  ],
  [
    "문화센터에 가요",
    "그림 수업",
    "붓",
    "가위",
    "물감 칠하기",
    "오후 2시",
    "문화센터",
  ],
  [
    "손님을 맞아요",
    "다과 모임",
    "찻잔",
    "꽃병",
    "차 마시기",
    "오후 4시",
    "사랑방",
  ],
  [
    "외출할 준비를 해요",
    "외출",
    "구두",
    "모자",
    "발 보호하기",
    "오전 9시",
    "현관",
  ],
  [
    "도서관에서 살펴봐요",
    "독서 모임",
    "책갈피",
    "안경",
    "읽던 쪽 표시하기",
    "오후 1시",
    "도서관",
  ],
];
const gY = [
  ["차를 차려요", "찻잔", "받침", "주전자"],
  ["정원을 둘러봐요", "화분", "돌", "나무"],
  ["집 안을 정돈해요", "의자", "탁자", "책장"],
  ["나들이 준비를 해요", "모자", "돗자리", "가방"],
  ["함께 쉴 자리를 살펴요", "벤치", "등불", "나무"],
  ["마을 공간을 살펴요", "우체국", "시장", "은행"],
  ["방을 정돈해요", "베개", "이불", "쿠션"],
];
const MY = [
  [
    "아침 장을 봐요",
    "오전 9시",
    "시장",
    "채소 고르기",
    "빵 사기",
    "바구니 들기",
  ],
  [
    "책을 빌려요",
    "오후 2시",
    "도서관",
    "책 빌리기",
    "책 고르기",
    "회원증 찾기",
  ],
  [
    "동네 산책을 해요",
    "오후 4시",
    "공원",
    "산책하기",
    "벤치에 앉기",
    "운동화 신기",
  ],
  [
    "편지를 보내요",
    "오전 11시",
    "우체국",
    "편지 부치기",
    "집에 가기",
    "우표 사기",
  ],
  [
    "그림을 배워요",
    "오후 3시",
    "문화센터",
    "꽃 그리기",
    "작품 전시하기",
    "붓 준비하기",
  ],
  ["기차를 타요", "오전 8시", "기차역", "표 사기", "기차 타기", "시간표 보기"],
  ["빵을 골라요", "오후 1시", "빵집", "빵 고르기", "계산하기", "쟁반 들기"],
];
const wY = [
  ["소풍 가방을 챙겨요", "김밥 물통 수건 모자 돗자리 귤"],
  ["꽃집에 들러요", "장미 국화 백합 화분 리본 물통"],
  ["과일을 사요", "참외 포도 딸기 사과 배 귤"],
  ["부엌을 정돈해요", "냄비 접시 그릇 집게 국자 컵"],
  ["그림을 그려요", "붓 종이 물감 연필 지우개 자"],
  ["빨래를 널어요", "수건 양말 셔츠 바지 집게 모자"],
  ["여행을 준비해요", "지도 가방 지갑 표 모자 수첩"],
];
const DY = [
  ["꽃무늬를 찾아요", "꽃", "잎", "열매"],
  ["그릇을 살펴요", "컵", "접시", "공기"],
  ["채소를 골라요", "파", "무", "콩"],
  ["우편물을 나눠요", "편지", "엽서", "신문"],
  ["옷을 정리해요", "조끼", "셔츠", "바지"],
  ["공원을 둘러봐요", "새", "나비", "벌"],
  ["하늘을 살펴요", "별", "달", "구름"],
];
const hY = [
  [
    "공원에서 그림을 그려요",
    "그리기",
    "앉아서 쉴 자리 마련",
    "마실 물 챙기기",
    "색연필",
    "돗자리",
    "물통",
    "냄비",
    "가방 열기|그림 도구 넣기|가방 닫기|가방 메기",
  ],
  [
    "꽃씨를 심어요",
    "흙 파기",
    "물 주기",
    "이름 적어 꽂기",
    "모종삽",
    "물뿌리개",
    "이름표",
    "장갑",
    "흙에 구멍 내기|씨앗 넣기|흙 덮기|물 주기",
  ],
  [
    "손님에게 차를 내요",
    "차 따르기",
    "잔 받치기",
    "손 닦기",
    "주전자",
    "받침",
    "수건",
    "연필",
    "찬장 열기|찻잔 꺼내기|차 따르기|손님에게 건네기",
  ],
  [
    "사진을 정리해요",
    "사진 붙이기",
    "날짜 쓰기",
    "가장자리 오리기",
    "풀",
    "펜",
    "가위",
    "수저",
    "앨범 열기|사진 뒷면에 풀 바르기|사진 붙이기|앨범 덮기",
  ],
  [
    "탁자를 정리해요",
    "물기 닦기",
    "부스러기 쓸기",
    "쓰레기 담기",
    "행주",
    "빗자루",
    "봉투",
    "쿠션",
    "분무기 들기|탁자에 물 뿌리기|행주로 닦기|행주 빨기",
  ],
  [
    "도시락을 싸요",
    "밥 담기",
    "국물 뜨기",
    "반찬 집기",
    "도시락통",
    "국자",
    "젓가락",
    "모자",
    "통 열기|밥 담기|뚜껑 닫기|보자기로 싸기",
  ],
  [
    "바느질을 해요",
    "실 꿰기",
    "천 자르기",
    "길이 재기",
    "바늘",
    "가위",
    "줄자",
    "주걱",
    "실을 바늘에 꿰기|천에 바늘 넣기|실 당기기|매듭짓기",
  ],
];
const topicsByDomain = {
  L: IY,
  S: gY,
  O: MY,
  M: wY,
  A: DY,
  E: hY,
};
const aY = {
  L1: "M1 고르기",
  L2: "M2 연결",
  L5: "M6 말하기",
  S1: "M1 고르기",
  S2: "M2 연결",
  S4: "M8 카드 놓기",
  O1: "M1 표시",
  O2: "M5 쓰기",
  O4: "M6 말하기",
  M2: "M4 배열",
  M4: "M1 고르기",
  M5: "M8 시연",
  A1: "M3 묶기",
  A2: "M6 말하기",
  A4: "M5 기록",
  E1: "M1 고르기",
  E2: "M4 배열",
  E3: "M6 말하기",
  E4: "M3 분류",
};
function createExercises(C, I, w, M) {
  const [G, h, a, b, e, i, n, Y, x] = C,
    U = (...V) => V[w],
    l = (V) => V.join("　/　"),
    c = (V, H, K, W, j = "") => {
      const z = (L) => [...L.slice(M % L.length), ...L.slice(0, M % L.length)];
      if (
        (I === "E1" && (H = [H[0], l(z(H[1].split("　/　")))]),
        (I === "M4" || I === "E3" || (I === "L1" && !w)) && (H = z(H)),
        I === "S2")
      ) {
        const L = ["가", "나", "다", "라"],
          u = z(H);
        ((K = L[u.findIndex(($) => $[0] === K)]),
          (H = u.map(($, CA) => [L[CA], ...$.slice(1)])));
      }
      return {
        prompt: V,
        view: H,
        answer: K,
        hint: W,
        setup: j,
      };
    };
  switch (I) {
    case "L1":
      return c(
        U(
          `${h} 안내에서 ‘${a}’를 찾아 짚으세요.`,
          `${b} 말고 맨 앞의 물건을 고르세요.`,
          `${b} 바로 뒤에 있고 달력 앞에 있는 물건을 고르세요.`,
        ),
        U([b, a], [a, b, "달력"], ["달력", b, a, "달력", "가방"]),
        a,
        "지시문의 핵심 낱말을 한 번 더 읽어 주세요.",
      );
    case "L2":
      return c(
        `${h} 준비에 필요한 일과 도구를 이으세요.`,
        [
          l([e, "사진 찍기", "소리 녹음하기"].slice(0, w + 1)),
          l(
            [b, "사진기", a, "녹음기"]
              .filter((V) => w || V !== "사진기")
              .slice(0, w + 2),
          ),
        ],
        l(
          [e + " ↔ " + a, "사진 찍기 ↔ 사진기", "소리 녹음하기 ↔ 녹음기"].slice(
            0,
            w + 1,
          ),
        ),
        "먼저 어떤 일을 하는지 짚어 보세요.",
      );
    case "L5":
      return c(
        "안내를 듣고 아직 모르는 내용을 물어보세요.",
        [
          h,
          U(
            `내일 ${i}에 만나요. 장소는 미정이에요.`,
            `내일 ${n}에서 만나요. 시간은 미정이에요.`,
            `내일 ${n}에서 만나기로 했지만 장소가 바뀌었어요. 새 장소와 시각은 미정이에요.`,
          ),
        ],
        U("어디에서 만나요?", "몇 시에 만나요?", "어디에서 몇 시에 만나요?"),
        "이미 정해진 정보와 더 필요한 정보를 나눠 보세요.",
      );
    case "S1":
      return c(
        U(
          `${h} 바로 오른쪽 칸을 찾으세요.`,
          `${b} 왼쪽 아래 대각선 칸을 찾으세요.`,
          `${h} 바로 오른쪽이면서 ${a} 바로 위인 칸을 찾으세요.`,
        ),
        U(
          [["①", h, "②"]],
          [
            ["①", "②", b],
            ["③", "④", "⑤"],
          ],
          [
            ["①", h, "②"],
            ["③", "④", a],
          ],
        ),
        U("②", "④", "②"),
        "기준이 되는 물건부터 짚고 방향을 따라가세요.",
      );
    case "S2":
      return c(
        U(
          "두 물건의 칸이 맞닿은 줄과 ‘이웃’을 이으세요.",
          "두 물건 사이에 한 칸이 빈 줄과 ‘한 칸’을 이으세요.",
          `${h} 오른쪽에 한 칸을 비우고 ${a} 카드가 있는 줄과 ‘한 칸’을 이으세요.`,
        ),
        [
          ["가", h, a, "□"],
          ["나", h, "□", a],
          ...(w > 0 ? [["다", a, h, "□"]] : []),
          ...(w > 1 ? [["라", a, "□", h]] : []),
        ],
        U("가", "나", "나"),
        "빈칸을 손으로 하나씩 세어 보세요.",
      );
    case "S4":
      return c(
        U(
          `${h} 카드를 ${a} 카드 바로 위에 놓으세요.`,
          `${h} 왼쪽에 ${a}, ${h} 아래에 ${b} 카드를 놓으세요.`,
          `오른쪽 위에 ${h}, 바로 왼쪽에 ${b}, ${b} 아래에 ${a} 카드를 놓으세요.`,
        ),
        [
          ["□", "□"],
          ["□", "□"],
        ],
        U(
          `같은 열에서 위 ${h}, 아래 ${a}`,
          `윗줄 ${a}, ${h} 순서. 오른쪽 아래 ${b}`,
          `윗줄 ${b}, ${h} 순서. 왼쪽 아래 ${a}`,
        ),
        "위쪽 한 장의 자리부터 확인하세요.",
        l([h, a, b].slice(0, w ? 3 : 2)) + " 이름 카드 준비",
      );
    case "O1":
      return c(
        "일정표에서 오늘 약속의 시간대를 고르세요.",
        [
          U(
            "오늘 " + h,
            "어제 저녁 7시 / 오늘 " + h,
            "내일 저녁 6시 / 오늘 " + h + " / 어제 낮 12시",
          ),
          U("오전 / 오후", "오전 / 오후 / 저녁", "오전 / 오후 / 저녁 / 밤"),
        ],
        h.slice(0, 2),
        "오늘에 해당하는 줄부터 찾으세요.",
      );
    case "O2":
      return c(
        "안내를 보고 지금 있는 곳을 적으세요.",
        [
          U(
            "현재 위치  " + a,
            "다음 목적지는 집입니다. 지금은 " + a + "에 있습니다.",
            "집에서 출발해 " + a + "에 도착했습니다. 다음에는 약국에 갑니다.",
          ),
        ],
        a,
        "먼저 도착한 곳을 확인해 보세요.",
      );
    case "O4":
      return c(
        "지금 할 일을 한 가지 말하세요.",
        [
          a,
          U(
            "지금  " + b,
            "지금  " + b + " / 다음  " + e,
            "마친 일  " + i + " / 다음  " + e + " / 지금  " + b,
          ),
        ],
        b,
        "아직 하지 않은 다음 일은 잠시 가리세요.",
      );
    case "M2": {
      const V = h.split(" ").slice(0, w + 2);
      return c(
        "안내자가 읽은 순서와 거꾸로 카드를 놓으세요.",
        [...V.slice(1), V[0]],
        l([...V].reverse()),
        "맨 마지막에 들은 물건부터 떠올려 보세요.",
        "보기 카드를 가리고 다음을 한 번 읽은 뒤 보여 주세요. " + l(V),
      );
    }
    case "M4": {
      const V = h.split(" ").slice(2, 4 + w);
      return c(
        "잠깐 본 물건을 모두 고르세요.",
        h
          .split(" ")
          .slice(0, 4 + w)
          .reverse(),
        l(V),
        "한 물건씩 떠올리고 보기를 살펴보세요.",
        "보기를 가린 채 다음 물건 이름만 보여 준 뒤 덮으세요. " + l(V),
      );
    }
    case "M5":
      return c(
        `${U("종이 울리면", "박수를 두 번 치면", "‘준비 끝’이라는 말을 들으면")} 손을 드세요.`,
        [G, "차례로 살펴볼 물건", ...h.split(" ").slice(0, w + 1)],
        "정한 신호 뒤 스스로 손을 듦",
        "시작 전에 약속을 한 번만 다시 확인하세요.",
        `약속 문장을 가린 뒤 물건을 하나씩 짚습니다. ${w + 1}개를 모두 짚은 다음 ${U("종을 한 번 울리세요.", "박수를 두 번 치세요.", "‘준비 끝’이라고 말하세요.")}`,
      );
    case "A1": {
      const V = Array.from(
        {
          length: 4 + 2 * w,
        },
        (H, K) => [h, a, h, b, a, h, b, h][(K + M) % 8],
      );
      return c(
        `‘${h}’만 찾아 한 묶음으로 모으세요.`,
        V,
        V.flatMap((H, K) => (H === h ? [K + 1] : [])).join(", ") + "번째",
        "왼쪽에서 한 칸씩 살펴보세요.",
      );
    }
    case "A2": {
      const V = Array.from(
        {
          length: 4 + w * 2,
        },
        (H, K) => [a, h, b, a, h, a, a, b][(K + M) % 8],
      );
      return c(
        `한 칸씩 보면서 ‘${a}’이면 ‘네’, 아니면 ‘아니요’라고 말하세요.`,
        V,
        l(V.map((H) => (H === a ? "네" : "아니요"))),
        "한 번에 한 칸씩 손으로 가리켜 주세요.",
        "종이로 다음 칸을 가려 두세요.",
      );
    }
    case "A4": {
      const V = Array.from(
          {
            length: [3, 4, 6][w],
          },
          (W, j) => ["↑", "↓", "↑", "↑", "↓", "↓", "↑"][(j + M) % 7],
        ),
        H = [h, a, b, h, b, a],
        K = [a, b, h, b, a, h];
      return c(
        "화살표가 가리키는 위 또는 아래의 낱말을 차례로 적으세요.",
        [H.slice(0, V.length), V, K.slice(0, V.length)],
        l(V.map((W, j) => (W === "↑" ? H[j] : K[j]))),
        "화살표와 같은 세로줄에서만 살펴보세요.",
      );
    }
    case "E1":
      return c(
        U(
          "두 가지 일에 쓸 물건을 하나씩 고르세요.",
          "할 일마다 필요한 준비물을 하나씩 고르세요.",
          "이미 챙긴 물건은 " + n + "입니다. 더 필요한 준비물만 고르세요.",
        ),
        [
          l([h, a, b].slice(0, w === 2 ? 3 : 2)),
          l(U([e, Y, i], [i, Y, e, "꽃병"], [n, Y, i, "꽃병", e])),
        ],
        l([e, i]),
        "할 일을 하나씩 짚고 골라 보세요.",
      );
    case "E2": {
      const V = x.split("|").slice(0, w + 2);
      return c(
        "제시된 일을 먼저 하는 순서대로 놓으세요.",
        M % 2 ? [...V].reverse() : [V.at(-1), ...V.slice(0, -1)],
        V.join(" → "),
        "시작할 때 무엇부터 해야 하는지 짚어 보세요.",
      );
    }
    case "E3":
      return c(
        "× 표시가 있는 물건은 빼고 나머지만 말하세요.",
        [e, "× " + i, n, "× " + Y, "끈", "× 상자"].slice(
          0,
          3 + w + (w === 2 ? 1 : 0),
        ),
        l([e, n, ...(w === 2 ? ["끈"] : [])]),
        "이름을 말하기 전에 × 표시를 살펴보세요.",
      );
    case "E4":
      return c(
        `${e} 카드들을 ${U("크기로 나눈 뒤 색으로 다시 나누세요.", "색으로 나눈 뒤 크기로 다시 나누세요.", "크기, 색, 크기 순서로 세 번 나누세요.")}`,
        [
          "① 큰 빨강",
          "② 작은 파랑",
          "③ 작은 빨강",
          "④ 큰 파랑",
          ...(w ? ["⑤ 작은 파랑"] : []),
        ],
        U(
          "①④ / ②③ → ①③ / ②④",
          "①③ / ②④⑤ → ①④ / ②③⑤",
          "①④ / ②③⑤ → ①③ / ②④⑤ → ①④ / ②③⑤",
        ),
        "분류 기준이 바뀔 때 카드를 다시 한곳에 모으세요.",
      );
    default:
      throw Error(I);
  }
}
function createSheet(C, I, w, M) {
  const G = topicsByDomain[C][I];
  return {
    area: C,
    n: I,
    title: G[0],
    items: w.map((h) => {
      const { level: a, basis: b, need: e } = M[h];
      return {
        code: h,
        level: a,
        basis: b,
        need: e,
        name: skillNames[h],
        method: aY[h],
        id: `10-${h}-${a}-${I + 1}`,
        ...createExercises(G, h, "ABC".indexOf(a), I),
      };
    }),
  };
}
const difficultyLabels = {
  A: "기초",
  B: "기본",
  C: "확장",
};
function buildReport(C) {
  var K;
  const I = buildProfile(C),
    w = checkProfile(I),
    M = w.missing || [],
    G = Object.keys(skillNames)
      .filter((j) => C.all || skillCodes.includes(j))
      .map((j) => {
        const z = evaluateSkill(C, j),
          L = z.nums.filter((pA) => C.rows[pA]),
          u = z.vals.filter((pA) => pA !== null),
          $ = L.filter((pA) => {
            var OA;
            return !((OA = C.rows[pA].context) != null && OA.sim);
          }),
          CA = $.map((pA) => z.vals[z.nums.indexOf(pA)]).filter(
            (pA) => pA !== null,
          ),
          [GA, f] = z.vals,
          P =
            z.need === null &&
            C.confirm[j] !== "hold" &&
            GA === false &&
            f === true &&
            $.length === 2 &&
            $[0] === z.nums[0] &&
            C.rows[$[0]].date === C.rows[$[1]].date,
          DA =
            z.need !== null
              ? z.reason
              : P
                ? "첫날 중점 예상"
                : L.length === 0
                  ? "미수행"
                  : u.length
                    ? GA === false && L.length === 1
                      ? "비교 대기"
                      : z.reason
                    : "확인 필요";
        return {
          ...z,
          seen: L,
          valid: $,
          mid: DA,
          good: CA.length,
          pass: CA.filter(Boolean).length,
          focus: skillCodes.includes(j) && (z.need === 1 || P),
        };
      }),
    h = Object.fromEntries(G.map((j) => [j.code, j])),
    a = Object.fromEntries(
      skillCodes.map((j) => {
        const z = h[j];
        return [
          j,
          {
            need: +z.focus,
            level: z.level || (z.focus ? "A" : "B"),
            basis: z.level
              ? "단계 확인"
              : z.focus
                ? "단서 제공 예시"
                : "공통 예시",
          },
        ];
      }),
    ),
    b = [...domainCodes].map(
      (j) => skillCodes.filter((z) => z[0] === j && a[z].need).length,
    ),
    e = M.length ? allocateUnits(b, [3, 3, 3, 3, 3, 4]) : w,
    { groups: i } = scheduleSheets(a, e),
    n = {},
    Y = i.map(({ area, codes }, L) => {
      const u = n[area] || 0;
      return (
        (n[area] = u + 1),
        {
          ...createSheet(area, u, codes, a),
          week: 1 + Math.floor(L / 2),
          slot: 1 + (L % 2),
        }
      );
    }),
    sheets = C.snapshot?.sheets ?? Y,
    x = [...domainCodes].map((j, z) => {
      const L = G.filter((u) => u.code[0] === j);
      return {
        a: j,
        weight: e.weights[z],
        units: e.units[z],
        f: b[z],
        seen: L.flatMap((u) => u.valid).length,
        good: L.reduce((u, $) => u + $.good, 0),
        matched: L.reduce((u, $) => u + $.pass, 0),
        keys: L.filter((u) => u.focus).map((u) => u.code),
      };
    }),
    U = G.flatMap((j) => j.seen).sort((j, z) => C.rows[z].end - C.rows[j].end),
    l = (K = questionsByNumber[U[0]]) == null ? void 0 : K.code,
    c =
      sheets.flatMap((sheet) => sheet.items).find((item) => item.need)?.code ||
      skillCodes.find((j) => j === l) ||
      skillCodes.find((j) => j[0] === (l == null ? void 0 : l[0])) ||
      "L1",
    V = U.filter((j) => {
      var z;
      return (z = C.rows[j].context) == null ? void 0 : z.sim;
    }),
    H = Object.fromEntries(
      U.map((j) => {
        const z = C.rows[j];
        return [
          j,
          z.skipped
            ? "건너뜀"
            : z.parts.flatMap((L) => L.values || []).join(" / ") ||
              "직접 관찰 필요",
        ];
      }),
    );
  return {
    obs: G,
    lookup: h,
    model: a,
    area: x,
    sheets,
    pending: M,
    done: U,
    recent: l,
    target: c,
    responses: H,
    sim: V,
  };
}
export { createSheet, difficultyLabels, buildReport };
