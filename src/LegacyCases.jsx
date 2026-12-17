import React from "react";

import {
  activityBank,
  sampleProfiles,
  questions,
  samplePlans,
} from "./fixtures.jsx";
import {
  domainCodes,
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
} from "./allocation.jsx";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BookOpenIcon,
  CalendarBlankIcon,
  CaretDownIcon,
  CaretLeftIcon,
  CaretRightIcon,
  ChartBarIcon,
  CheckIcon,
  ClipboardTextIcon,
  ClockIcon,
  InfoIcon,
  LockSimpleIcon,
  MagnifyingGlassIcon,
  PathIcon,
  PauseIcon,
  PlayIcon,
  PrinterIcon,
  QuestionIcon,
  SpeakerHighIcon,
  UserCircleIcon,
  UsersThreeIcon,
  XIcon,
} from "./icons.jsx";
import {
  picnicItems,
  logo,
  awning,
  tofu,
  apple,
  milk,
  onion,
  umbrella,
  basket,
  mirror,
  raincoat,
} from "./pictures.jsx";
import {
  legacyKey,
  enableLocalSync,
  NC,
  loadAttempt,
  saveAttempt,
  clearLegacy,
  y2,
  syncEvents,
  Bw,
  rb,
} from "./legacyStorage.jsx";
const aC = ["언어기능", "시공간기능", "지남력", "기억력", "주의력", "집행기능"];
const Lb = [
  "두 날 모두 충족",
  "같은 어려움 반복",
  "첫날만 어려움",
  "첫날 도움 사용",
  "두 날 같은 단서",
  "비교 과제 미확인",
  "기록 누락",
];
const ub = ["확인 전", "단서 하나로 해결", "스스로 해결", "조건을 더해 해결"];
function ScenarioPreview() {
  const [C, I] = React.useState("E1"),
    [w, M] = React.useState(1),
    [G, h] = React.useState(1),
    a = sampleProfiles[0][C],
    b = domainCodes.indexOf(C[0]),
    e = questions.filter((K) => K.code === C),
    i = [0, 1].map((K) => ({
      day: "2026-12-1" + (4 + K),
      code: C,
      scene: K ? "다른 소재" : "첫 소재",
      actor: "본인",
      access: true,
      delivered: true,
      comparable: true,
      done: w !== 6 || !!K,
      check: w !== 5,
      goal: w === 0 || w === 4 || (w === 2 && !!K),
      error: "같은 유형",
      cue: "단서 1",
      h: w === 4 || (w === 3 && !K) ? 3 : 0,
      signal: true,
      expression: true,
    })),
    n = compareAttempts(...i),
    Y = Xa({
      confirmed: G > 0,
      singleCue: G === 1,
      independent: G > 1,
      extra: G === 3,
    }),
    x = {
      ...sampleProfiles[0],
      [C]: {
        ...a,
        need: n.need,
        level: Y,
        level_ref: Y && "simulation",
      },
    },
    U = checkProfile(x),
    l = a && !U.missing ? $a(x) : null,
    c = checkProfile(sampleProfiles[0]),
    V = Object.values(activityBank).filter(
      (K) => K.code === C && K.level === Y && K.source === K.id,
    ),
    H = (K) => {
      var W, j;
      (I(K),
        M(((W = sampleProfiles[0][K]) == null ? void 0 : W.need) ?? 6),
        h(
          ["", "A", "B", "C"].indexOf(
            ((j = sampleProfiles[0][K]) == null ? void 0 : j.level) || "",
          ),
        ));
    };
  return (
    <div className="lab">
      <p>
        {
          "가상 기록 한 가지를 바꿔 배정량을 비교합니다. 이 화면의 변경은 가상 비교에만 사용합니다."
        }
      </p>
      <div className="labgrid">
        <label>
          {"인지 영역"}
          <select
            value={b}
            onChange={(K) =>
              H(
                Object.keys(skillNames).find(
                  (W) => W[0] === domainCodes[K.target.value],
                ),
              )
            }
          >
            {aC.map((K, W) => (
              <option key={K} value={W}>
                {K}
              </option>
            ))}
          </select>
        </label>
        <label>
          {"세부 기능"}
          <select value={C} onChange={(K) => H(K.target.value)}>
            {Object.keys(skillNames)
              .filter((K) => K[0] === domainCodes[b])
              .map((K) => (
                <option key={K} value={K}>
                  {K}
                  {"　"}
                  {skillNames[K]}
                </option>
              ))}
          </select>
        </label>
      </div>
      <h3>
        {"검사 문항　"}
        <small>{a ? "필수 19개에 포함" : "추가 관찰용"}</small>
      </h3>
      {C === "M3" && (
        <p>
          {
            "먼저 목록을 등록하고 다른 활동 뒤 회상합니다. 54 → 53, 88 → 87 순서입니다."
          }
        </p>
      )}
      {e
        .sort(
          (K, W) => K.visit - W.visit || (C === "M3" ? -1 : 1) * (+K.id - W.id),
        )
        .map((K) => (
          <details key={K.id}>
            <summary>
              <b>
                {K.id}
                {"　"}
                {K.visit === 1 ? "첫날" : "다른 날"} {K.role}
              </b>
              {"　"}
              {K.prompt}
            </summary>
            <p>{K.stimulus}</p>
            <p>
              <b>{"허용 반응"}</b>
              {"　"}
              {K.accept}
            </p>
            <p>{K.exception}</p>
          </details>
        ))}
      <p className="explain">{e[0].boundary}</p>
      {a ? (
        <React.Fragment>
          <h3>{"두 날의 관찰과 별도 난이도 확인"}</h3>
          <div className="labgrid">
            {[
              [Lb, w, M, "관찰 가정"],
              [ub, G, h, "새 장면에서의 수행"],
            ].map(([K, W, j, z]) => (
              <label key={z}>
                {z}
                <select value={W} onChange={(L) => j(+L.target.value)}>
                  {K.map((L, u) => (
                    <option key={L} value={u}>
                      {L}
                    </option>
                  ))}
                </select>
              </label>
            ))}
          </div>
          <div className="labres" aria-live="polite">
            <b>
              {n.need === 1
                ? "중점 후보"
                : n.need === 0
                  ? "유지 후보"
                  : n.review
                    ? "중점 검토 대기"
                    : "필요도 미정"}
              {"　/　"}
              {["단계 미정", "기초", "기본", "확장"][G]}
            </b>
            {U.missing ? (
              <p>
                {"편성 보류　"}
                {n.reason || "별도 장면에서 단계를 확인해 주세요."}
              </p>
            ) : (
              <React.Fragment>
                <p>
                  {aC[b]}
                  {"　가중치 "}
                  {c.weights[b].toFixed(2)}
                  {" → "}
                  {U.weights[b].toFixed(2)}
                  {"　/　"}
                  {c.units[b]}
                  {" → "}
                  {U.units[b]}
                  {"단위"}
                </p>
                <small>
                  {aC.map((K, W) => K + " " + U.units[W]).join("　")}
                </small>
                <p>
                  {l.error
                    ? "구성 보류　" + l.error
                    : "24단위 초안 조합 가능　/　" +
                      skillNames[C] +
                      " " +
                      l.counts[C] +
                      "회"}
                </p>
                {l.groups && (
                  <details>
                    <summary>{"12주 활동 조합 보기"}</summary>
                    {l.groups.map((K, W) => (
                      <p key={W}>
                        {1 + Math.floor(W / 2)}
                        {"주 "}
                        {1 + (W % 2)}
                        {"단위　"}
                        {K.items.map((j) => j.title).join(" / ")}
                      </p>
                    ))}
                  </details>
                )}
                <p>
                  {V.length
                    ? V.length +
                      "개 원고 후보 중 예시　" +
                      V[0].id +
                      "　" +
                      V[0].prompt
                    : "해당 단계의 원고가 없어 구성을 보류합니다."}
                </p>
              </React.Fragment>
            )}
          </div>
          <small>
            {
              "나머지 18개는 가상 기본값입니다. 배정량은 전체 24단위로 계산하며 원고 확보와 승인은 별도입니다."
            }
          </small>
        </React.Fragment>
      ) : (
        <p>
          {
            "현재 주기에는 편성 비율에 넣지 않습니다. 미관찰 기능은 유지로 처리하지 않습니다."
          }
        </p>
      )}
    </div>
  );
}
const yb = [
  "화단을 가꿔요",
  "찻자리를 마련해요",
  "동네 도서관에 가요",
  "시장에 다녀와요",
  "빨래를 정리해요",
  "방 안을 단장해요",
  "이웃에게 편지를 보내요",
  "식탁을 준비해요",
  "생일을 준비해요",
  "버스 나들이를 떠나요",
  "동네 모임에 가요",
  "작은 전시회를 열어요",
];
const d2 = [
  ["박영자", "A017", "6주 점검", "오전 10시"],
  ["박영자", "B034", "추가 관찰", "오후 2시"],
  ["이정숙", "C052", "구성 검토", "오후 4시"],
];
const bk = ["언어기능", "시공간기능", "지남력", "기억력", "주의력", "집행기능"];
const P2 = "LSOMAE";
const Sh = {
  A: "기초",
  B: "기본",
  C: "확장",
};
const lk = bk.map((C, I) => [
  ...new Set(
    samplePlans
      .flat()
      .filter((w) => w.area === P2[I])
      .flatMap((w) => w.items.map((M) => M.name)),
  ),
]);
const q2 = (C, I) => samplePlans[I].filter((w) => w.area === P2[C]).length;
const F2 = (C, I, w) => samplePlans[w][2 * C - 2 + I];
const It = (C) => bk[P2.indexOf(C.area)];
const Pb = [
  ["목록", UsersThreeIcon],
  ["테스트", PlayIcon],
  ["결과", ChartBarIcon],
  ["로드맵", PathIcon],
  ["구성", BookOpenIcon],
  ["제작", PrinterIcon],
  ["일지", ClipboardTextIcon],
  ["내 정보", UserCircleIcon],
];
const YC = () =>
  new Date().toLocaleTimeString("ko-KR", {
    hour12: false,
  });
function LegacyModal({ label, close, children, extra = "" }) {
  const G = React.useRef(null);
  return (
    React.useEffect(() => {
      var b;
      let h = G.current,
        a = document.activeElement;
      return (
        h.showModal(),
        (b = h.querySelector("[data-first]")) == null || b.focus(),
        () => {
          (h.close(),
            a == null ||
              a.focus({
                preventScroll: true,
              }));
        }
      );
    }, []),
    (
      <dialog
        ref={G}
        aria-label={label}
        className={extra}
        onCancel={(h) => {
          (h.preventDefault(), close == null || close());
        }}
        onClick={(h) => {
          h.target === G.current && (close == null || close());
        }}
      >
        <article>
          <header>
            <h2>{label}</h2>
            {close && (
              <button className="icon" aria-label="닫기" onClick={close}>
                <XIcon />
              </button>
            )}
          </header>
          {children}
        </article>
      </dialog>
    )
  );
}
function PlanReview({ w: record, change, post, view, setView, locked }) {
  const [a, b] = React.useState(false);
  return (
    <div className="controls">
      <div className="weeksel">
        <button
          className="icon"
          aria-label="이전 주"
          disabled={record === 1}
          onClick={() => change(record - 1)}
        >
          <CaretLeftIcon />
        </button>
        <button
          className="weekname"
          onClick={() => b(true)}
          aria-haspopup="dialog"
        >
          {record}
          {"주차 "}
          <CaretDownIcon />
        </button>
        <button
          className="icon"
          aria-label="다음 주"
          disabled={record === 12}
          onClick={() => change(record + 1)}
        >
          <CaretRightIcon />
        </button>
      </div>
      {locked ? (
        <b className="muted">
          <LockSimpleIcon />
          {"읽기 전용"}
        </b>
      ) : (
        setView && (
          <div className="seg">
            {["요약", "활동 상세"].map((e, i) => (
              <button
                key={e}
                aria-pressed={view === i}
                onClick={() => setView(i)}
              >
                {view === i && <CheckIcon weight="bold" />}
                {e}
              </button>
            ))}
          </div>
        )
      )}
      {a && (
        <LegacyModal label="주차 선택" extra="picker" close={() => b(false)}>
          <ReviewSummary
            w={record}
            post={post}
            change={(e) => {
              (change(e), b(false));
            }}
          />
        </LegacyModal>
      )}
    </div>
  );
}
function ReviewSummary({ w: record, post, change }) {
  return (
    <React.Fragment>
      {(post ? [0, 6] : [0]).map((M) => (
        <div key={M}>
          <b className={M ? "teal" : "muted"}>
            {post ? (
              M ? (
                "점검 후 재편성"
              ) : (
                <React.Fragment>
                  <LockSimpleIcon />
                  {"배부 완료"}
                </React.Fragment>
              )
            ) : (
              "최초 배정"
            )}
          </b>
          <div className="gridweek">
            {Array.from(
              {
                length: post ? 6 : 12,
              },
              (G, h) => {
                let a = h + M + 1;
                return (
                  <button
                    key={a}
                    className={post && !M ? "past" : ""}
                    aria-pressed={record === a}
                    onClick={() => change(a)}
                  >
                    {record === a && <CheckIcon weight="bold" />}
                    {a}
                    {"주"}
                  </button>
                );
              },
            )}
          </div>
        </div>
      ))}
    </React.Fragment>
  );
}
function PlanTotals({ post }) {
  return (
    <React.Fragment>
      <header>
        <h3>{"12주 전체 배정량"}</h3>
        <small>{"총 24단위"}</small>
      </header>
      <table>
        <thead>
          <tr>
            <th>{"인지 영역"}</th>
            <th>{"가중치"}</th>
            <th>{"최초"}</th>
            {!!post && <th>{"점검 후"}</th>}
          </tr>
        </thead>
        <tbody>
          {bk.map((I, w) => (
            <tr key={I}>
              <th>{I}</th>
              <td>
                {planGroups
                  .slice(0, 1 + post)
                  .map((M) => (1 + M[w].length / lk[w].length).toFixed(2))
                  .join(" → ")}
              </td>
              <td>
                {q2(w, 0)}
                {"단위"}
              </td>
              {!!post && (
                <td className="teal">
                  {q2(w, 1)}
                  {"단위"}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </React.Fragment>
  );
}
function WeekComparison({
  idx: index,
  w: record,
  change,
  post,
  view,
  setView,
  go: navigate,
}) {
  const [b, e] = React.useState(false),
    [i, n] = React.useState(void 0),
    Y = i === void 0 && record === 9 && post ? 0 : i,
    x = React.useRef(0),
    U = post && record <= 6,
    l = post && !U,
    c = [0, 1].map((j) => [F2(record, j, 0), F2(record, j, post)]),
    V = c.filter(([j, z]) => j.area === z.area).length,
    H = React.useRef(null),
    K = (j) => {
      (change(j), n(void 0), e(false));
    },
    W = () => {
      (e(false),
        requestAnimationFrame(() => {
          var j, z;
          (window.scrollTo(0, x.current),
            (j = H.current) == null ||
              j.focus({
                preventScroll: true,
              }),
            (z = H.current) == null ||
              z.scrollIntoView({
                block: "nearest",
              }));
        }));
    };
  return (
    <div className="compare">
      <aside className="panel rail">
        <h2>{"12주 계획"}</h2>
        <ReviewSummary w={record} post={post} change={K} />
        <header>
          <small>{"12주 전체"}</small>
          <b>{"72개 활동"}</b>
        </header>
      </aside>
      <section className="panel review">
        <CaseHeading
          idx={index}
          statusText={index === 1 ? "편성 완료" : null}
        />
        {b ? (
          <div className="evidence">
            <header>
              <h2>
                {record}
                {"주차 조정 근거"}
              </h2>
              <button
                className="icon"
                aria-label="닫기"
                autoFocus={true}
                onClick={W}
              >
                <XIcon />
              </button>
            </header>
            <div className="pairdata">
              {c.map(([j, z], L) => (
                <div key={L}>
                  <small>
                    {L + 1}
                    {"단위"}
                  </small>
                  <h3>
                    {j.area === z.area
                      ? "집행기능 유지 / 계획 → 순서화"
                      : It(j) + " → " + It(z)}
                  </h3>
                </div>
              ))}
            </div>
            <PlanTotals post={post} />
            <p>{"1~6주 배부본은 유지하고 7~12주만 다시 편성했습니다."}</p>
            <footer>
              <button className="main" onClick={W}>
                <ArrowLeftIcon />
                {record}
                {"주차 비교로 돌아가기"}
              </button>
            </footer>
          </div>
        ) : (
          <React.Fragment>
            <PlanReview
              w={record}
              post={post}
              view={view}
              setView={setView}
              locked={U}
              change={K}
            />
            <header className="change" aria-live="polite">
              <h3>
                {l
                  ? V
                    ? "영역 1개 변경 / 활동 1개 교체"
                    : "두 단위 모두 영역 변경"
                  : U
                    ? "배부한 학습 활동"
                    : "최초 학습 계획"}
              </h3>
              <small>{l ? "활동 6개 유지" : "활동 6개"}</small>
            </header>
            {c.map(([j, z], L) => {
              const u = l && j.area === z.area,
                $ = U || view;
              return (
                <section
                  key={L}
                  className={
                    "unit " + (Y === L ? "folded " : "") + (u ? "maintain" : "")
                  }
                >
                  <header>
                    <h3>
                      {L + 1}
                      {"단위 "}
                      <small>{"활동 3개"}</small>
                    </h3>
                    {!!u && <b className="amber">{"집행기능 유지"}</b>}
                    {!!$ && (
                      <button
                        className="fold"
                        aria-label={
                          L + 1 + "단위 " + (Y === L ? "펼치기" : "접기")
                        }
                        aria-expanded={Y !== L}
                        onClick={() => n(Y === L ? 1 - L : L)}
                      >
                        {Y === L ? "펼치기" : "접기"}
                      </button>
                    )}
                  </header>
                  <div className={"pair " + (l ? "" : "one")}>
                    {(l ? [j, z] : [j]).map((CA, GA) => (
                      <React.Fragment key={GA}>
                        {!!GA && <ArrowRightIcon />}
                        <div
                          className={
                            "card " +
                            (GA ? "after " : "") +
                            ($ ? "detail" : "summary")
                          }
                        >
                          <div className="ctitle">
                            {!!l && <b>{GA ? "점검 후" : "점검 전"}</b>}
                            <h2>{It(CA)}</h2>
                          </div>
                          {$ ? (
                            <div className="rows">
                              <div className="cols fields">
                                <span>{"활동"}</span>
                                <span>{"단계"}</span>
                                <span>{"응답 방법"}</span>
                              </div>
                              {CA.items.map((f) => {
                                let P =
                                  u &&
                                  !(GA ? j : z).items.some(
                                    (DA) => DA.name === f.name,
                                  );
                                return (
                                  <div
                                    key={f.id}
                                    className={"cols " + (P ? "diff" : "")}
                                  >
                                    <span>
                                      {f.name}
                                      {P ? (GA ? " 추가" : " 제외") : ""}
                                    </span>
                                    <span>{Sh[f.level]}</span>
                                    <span>{f.method}</span>
                                  </div>
                                );
                              })}
                            </div>
                          ) : u ? (
                            <b>{GA ? "순서화 추가" : "계획 제외"}</b>
                          ) : null}
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                </section>
              );
            })}
            <footer>
              <small>
                {post
                  ? "1~6주 배부 완료　 /　 7~12주 재편성"
                  : "첫 주기　 /　 6주 점검 전"}
              </small>
              {l ? (
                <button
                  ref={H}
                  className="soft"
                  onClick={() => {
                    ((x.current = window.scrollY),
                      e(true),
                      window.scrollTo(0, 0));
                  }}
                >
                  <InfoIcon />
                  {"6주 점검 근거 보기"}
                </button>
              ) : U ? (
                <button className="soft" onClick={() => K(7)}>
                  {"7주차 비교 보기"}
                  <CaretRightIcon />
                </button>
              ) : (
                <button className="soft" onClick={() => navigate(4)}>
                  {"학습지 구성"}
                  <CaretRightIcon />
                </button>
              )}
            </footer>
          </React.Fragment>
        )}
      </section>
    </div>
  );
}
function CaseHeading({ idx: index, statusText }) {
  const [w, M, G] = d2[index];
  return (
    <header className="identity">
      <span className="avatar">{w[0]}</span>
      <h2>{w}</h2>
      <b className="muted">{M}</b>
      <span className="cycle">{"첫 주기"}</span>
      <span className="tag">{statusText || G}</span>
    </header>
  );
}
function PicnicTest({ finish, picnic, person, restored, regionOK }) {
  var SA, MA;
  const [h, a] = React.useState(
      () =>
        (restored == null ? void 0 : restored.opt) ||
        Bw({}, "regions", regionOK),
    ),
    [b] = React.useState(
      () => (restored == null ? void 0 : restored.sid) || crypto.randomUUID(),
    ),
    [e, i] = React.useState(false),
    [n, Y] = React.useState(0),
    x = React.useRef(
      (restored == null ? void 0 : restored.startedDay) || localDate(),
    ),
    U = React.useRef(-1),
    [l, c] = React.useState((restored == null ? void 0 : restored.phase) ?? 0),
    [V, H] = React.useState(
      (restored == null ? void 0 : restored.selected) || [],
    ),
    [K, W] = React.useState(""),
    [j, z] = React.useState(
      (restored == null ? void 0 : restored.help) || false,
    ),
    [L, u] = React.useState(false),
    $ = React.useRef((restored == null ? void 0 : restored.combined) || []),
    CA = React.useRef((restored == null ? void 0 : restored.singles) || []),
    GA = React.useRef(null);
  React.useEffect(() => {
    var JA;
    picnic &&
      l > 0 &&
      ((JA = GA.current) == null ||
        JA.focus({
          preventScroll: true,
        }),
      window.scrollTo(0, 0));
  }, [l, picnic]);
  const f = React.useRef(
      ((SA = restored == null ? void 0 : restored.events) == null
        ? void 0
        : SA.slice()) || [],
    ),
    P = React.useRef(
      Date.now() - ((restored == null ? void 0 : restored.elapsed) || 0),
    ),
    DA = React.useRef(0),
    pA = React.useRef(0),
    OA = (JA) =>
      f.current.push({
        seq: f.current.length + 1,
        eventId: b + "-" + (f.current.length + 1),
        version: "09.3",
        layout: picnic ? "P2" : "R1",
        at: new Date().toISOString(),
        choices: y.map((X) => X[1]),
        item:
          l === 0 ? "practice" : picnic ? ["", "101", "102a", "102b"][l] : "67",
        t: YC(),
        s: (Date.now() - P.current - DA.current) / 1e3,
        msg: (l ? "본 활동" : "연습") + " / " + JA,
      }),
    d = picnic && l > 1,
    y =
      picnic && l
        ? l === 1
          ? [picnicItems[1], picnicItems[2], picnicItems[3], picnicItems[0]]
          : l === 2
            ? [picnicItems[3], picnicItems[2]]
            : [picnicItems[0], picnicItems[3]]
        : l
          ? [
              [umbrella, "우산"],
              [basket, "장바구니"],
              [mirror, "손거울"],
              [raincoat, "우비"],
            ]
          : [
              [tofu, "두부"],
              [apple, "사과"],
              [milk, "우유"],
              [onion, "양파"],
            ],
    EA =
      picnic && l
        ? [
            "",
            "햇빛을 가릴 물건과 바닥에 깔 물건을 하나씩 골라 주세요.",
            "햇빛을 가릴 물건을 하나 골라 주세요.",
            "바닥에 깔 물건을 하나 골라 주세요.",
          ][l]
        : l
          ? "비를 피하고 장을 담을 물건을 하나씩 골라 주세요."
          : "사과와 우유를 골라 보세요.";
  React.useLayoutEffect(() => {
    U.current !== l &&
      (OA(restored && U.current < 0 ? "저장한 위치에서 재개" : "보기 제시"),
      (U.current = l));
    try {
      (saveAttempt({
        opt: h,
        sid: b,
        person,
        cycle: "C1",
        version: "09.3",
        startedDay: x.current,
        phase: l,
        selected: V,
        help: j,
        combined: $.current,
        singles: CA.current,
        events: f.current,
        elapsed: Math.max(
          0,
          (K === "pause" || K === "exit" ? pA.current : Date.now()) -
            P.current -
            DA.current,
        ),
      }),
        i(false),
        syncEvents());
    } catch {
      i(true);
    }
  }, [l, V, K, j, n, h]);
  const bA = () => {
      if ((Y((X) => X + 1), OA("다시 듣기"), !window.speechSynthesis))
        return u(true);
      speechSynthesis.cancel();
      const JA = new SpeechSynthesisUtterance(EA);
      ((JA.lang = "ko-KR"),
        (JA.rate = 0.82),
        (JA.onerror = (X) => {
          ["interrupted", "canceled"].includes(X.error) || u(true);
        }),
        speechSynthesis.speak(JA));
    },
    iA = () => {
      var JA;
      return (JA = window.speechSynthesis) == null ? void 0 : JA.cancel();
    };
  React.useEffect(() => () => iA(), []);
  const R = () => {
      (iA(), OA("휴식 시작"), (pA.current = Date.now()), W("pause"));
    },
    F = () => {
      ((DA.current += Date.now() - pA.current), OA("다시 시작"), W(""));
    },
    _ = (JA) => {
      if (
        (iA(),
        pA.current && K === "exit" && (DA.current += Date.now() - pA.current),
        OA(JA),
        !l && ["연습 마침", "연습 건너뜀"].includes(JA))
      ) {
        (c(1), H([]), u(false), window.scrollTo(0, 0));
        return;
      }
      if (picnic && l) {
        if (
          JA === "선택 확정" &&
          (l === 1 ? ($.current = [...V]) : CA.current.push(V[0]), l < 3)
        ) {
          (OA(l === 1 ? "두 물건 선택 완료" : "첫 번째 용도 확인 완료"),
            H([]),
            u(false),
            c(l + 1));
          return;
        }
        finish({
          label: "햇빛 아래 소풍",
          task: "101",
          id: b,
          sid: b,
          opt: h,
          interrupted: x.current !== localDate(),
          actor: "본인",
          access: true,
          delivered: true,
          day: localDate(),
          date: new Date().toLocaleDateString("ko-KR") + " " + YC(),
          events: f.current,
          action: JA,
          help: j,
          answer: $.current,
          checks: CA.current,
        });
        return;
      }
      finish({
        label: l ? "비 오는 날 장보기" : "장보기 연습",
        sid: b,
        id: b,
        opt: h,
        practiceOnly: !l,
        events: f.current,
        action: JA,
        help: j,
        answer: l && JA === "선택 확정" ? V : [],
        date: new Date().toLocaleDateString("ko-KR") + " " + YC(),
      });
    };
  return (
    <main className="senior">
      {e && (
        <LegacyModal
          label="진행 기록을 저장하지 못했어요"
          close={() => Y((JA) => JA + 1)}
        >
          <p>
            {"담당자와 함께 이 기기의 저장 공간이나 다른 창을 확인해 주세요."}
          </p>
          <button
            className="main"
            data-first={true}
            onClick={() => Y((JA) => JA + 1)}
          >
            {"다시 저장"}
          </button>
        </LegacyModal>
      )}
      <header>
        <h2>
          {l ? (picnic ? "소풍 준비" : "비 오는 날 장보기") : "장보기 연습"}
        </h2>
        <button onClick={R}>
          <PauseIcon weight="fill" />
          {"잠시 쉬기"}
        </button>
      </header>
      <section>
        <div
          className="awning"
          style={{
            backgroundImage: "url(" + awning + ")",
          }}
        />
        <div className="ask">
          <h1 ref={GA} tabIndex={-1}>
            {EA}
          </h1>
          <div className="guide" aria-live="polite">
            {picnic && l
              ? d
                ? "다른 그림을 누르면 선택이 바뀌어요."
                : j
                  ? "햇빛을 가릴 때와 앉을 때를 따로 생각해 보세요."
                  : "그림 두 개를 골라 주세요."
              : l
                ? j
                  ? "비를 피할 때와 물건을 담을 때를 따로 생각해 보세요."
                  : ""
                : "고른 그림을 다시 누르면 선택이 풀려요."}
          </div>
        </div>
        <div key={l} className={d ? "goods two" : "goods"}>
          {y.map(([JA, X]) => {
            let BA = V.includes(X);
            return (
              <button
                key={X}
                aria-label={X}
                aria-pressed={BA}
                onClick={() => {
                  var QA;
                  if (picnic && l === 1 && !BA && V.length === 2) {
                    (u(false), OA("선택 수 안내"), W("limit"));
                    return;
                  }
                  (d && !BA && V.length && OA(V[0] + " 취소"),
                    l &&
                      (QA = h.regions) != null &&
                      QA.enabled &&
                      a(rb(h, "regions", y.findIndex((cA) => cA[1] === X) + 1)),
                    OA(X + (BA ? " 취소" : " 선택")),
                    H(BA ? V.filter((cA) => cA !== X) : d ? [X] : [...V, X]));
                }}
              >
                {BA && (
                  <b aria-hidden="true">
                    <CheckIcon weight="bold" />
                    {"선택함"}
                  </b>
                )}
                <img src={JA} alt="" />
                {X}
              </button>
            );
          })}
        </div>
        {((MA = h.regions) == null ? void 0 : MA.enabled) && (
          <button className="soft" onClick={() => a(Bw(h, "regions", false))}>
            {"선택 위치 집계 끄기"}
          </button>
        )}
        {L && (
          <p role="status">{"이 기기에서 안내 음성을 재생할 수 없습니다."}</p>
        )}
        <footer>
          <button onClick={bA}>
            <SpeakerHighIcon />
            {"다시 듣기"}
          </button>
          {!!l && !d && (
            <button
              disabled={j}
              onClick={() => {
                (z(true), OA("두 목적 나누기 도움"));
              }}
            >
              <QuestionIcon />
              {j ? "도움 제공됨" : "도움"}
            </button>
          )}
          <span />
          {l ? (
            <button
              onClick={() => {
                (iA(), W("skip"));
              }}
            >
              {"건너뛰기"}
            </button>
          ) : (
            <React.Fragment>
              <button className="skipPractice" onClick={() => _("연습 건너뜀")}>
                {"연습 건너뛰기"}
              </button>
              <b aria-live="polite" className="progress">
                {V.length === 0
                  ? "2개를 고르세요"
                  : V.length === 1
                    ? "1개 더 고르세요"
                    : V.length === 2
                      ? "2개 선택"
                      : "2개만 남겨 주세요"}
              </b>
            </React.Fragment>
          )}
          <button
            className="main"
            disabled={
              l ? (picnic && !d ? V.length !== 2 : !V.length) : V.length !== 2
            }
            onClick={() => _(l ? "선택 확정" : "연습 마침")}
          >
            {l ? (picnic && l < 3 ? "다음" : "선택 마치기") : "연습 마치기"}
          </button>
        </footer>
      </section>
      {K === "limit" ? (
        <LegacyModal label="두 개를 고르셨어요" close={() => W("")}>
          <p>{"다른 그림을 고르려면 먼저 고른 그림을 다시 눌러 주세요."}</p>
          <footer>
            <button className="main" data-first={true} onClick={() => W("")}>
              {"계속할게요"}
            </button>
          </footer>
        </LegacyModal>
      ) : (
        K && (
          <LegacyModal
            key={K}
            label={
              K === "pause"
                ? "잠시 쉬고 있어요"
                : K === "exit"
                  ? "오늘은 여기서 마칠까요?"
                  : "이 활동을 건너뛸까요?"
            }
            close={K === "skip" ? () => W("") : F}
          >
            <p>
              {K === "skip"
                ? "답하지 않은 활동으로 남습니다."
                : "지금까지의 선택은 남습니다."}
            </p>
            <footer>
              <button
                onClick={() =>
                  K === "pause"
                    ? W("exit")
                    : _(K === "skip" ? "미응답" : "중단")
                }
              >
                {K === "skip" ? "건너뛰기" : "오늘 그만하기"}
              </button>
              <button
                className="main"
                data-first={true}
                onClick={K === "skip" ? () => W("") : F}
              >
                {"계속할게요"}
              </button>
            </footer>
          </LegacyModal>
        )
      )}
    </main>
  );
}
const gt = allocateUnits(
  planGroups[0].map((C) => C.length),
  lk.map((C) => C.length),
);
const RC =
  isValidPlan(samplePlans[0], gt.units, P2) &&
  !checkProfile(sampleProfiles[0]).missing;
const ZC = (C) => {
  var I;
  return (
    !hw(C) &&
    (C == null ? void 0 : C.actor) === "본인" &&
    (C == null ? void 0 : C.access) === true &&
    (C == null ? void 0 : C.delivered) === true &&
    RC &&
    !y2(C) &&
    !((I = C == null ? void 0 : C.notes) != null && I.length)
  );
};
function Observation({ trial, approved, go: navigate, save, date }) {
  var x;
  const [h, a] = React.useState(false),
    [b, e] = React.useState(false),
    i =
      hw(trial) ||
      (!(trial != null && trial.actor) ||
      !(trial != null && trial.delivered) ||
      !(trial != null && trial.access)
        ? "선택 환경을 확인해 주세요."
        : (x = trial == null ? void 0 : trial.notes) != null && x.length
          ? "보충 기록이 있습니다. 근거를 다시 확인해 주세요."
          : y2(trial)
            ? "회차 전송 대기 중입니다. 연결 상태를 확인해 주세요."
            : ""),
    n = trial && !i && RC,
    Y = () => {
      !n ||
        approved ||
        (save({
          approval: {
            id: trial.id,
            on: localDate(),
            version: "E1-R2",
            units: gt.units,
          },
          observation: null,
        })
          ? a(false)
          : e(true));
    };
  return trial ? (
    <React.Fragment>
      <section className={"decision " + (n ? "" : "wait")}>
        <small>{"집행기능　/　계획"}</small>
        <h2>
          {n
            ? approved
              ? "계획을 중점 연습에 포함했습니다"
              : "두 날 모두 한 가지 용도만 골랐습니다"
            : "계획 기능의 편성을 보류합니다"}
        </h2>
        <p>
          {i ||
            (RC
              ? "한 가지씩 물었을 때는 두 용도를 모두 구별했습니다."
              : "배정량과 원고가 일치하지 않습니다.")}
        </p>
      </section>
      <div className="pairproof">
        {[
          [nC, "비 오는 날 장보기"],
          [trial, "햇빛 아래 소풍"],
        ].map(([U, l]) => (
          <div key={l}>
            <small>
              {U.day.replaceAll("-", ". ")}
              {"　/　"}
              {l}
            </small>
            <h3>{U.answer.join(" + ") || "선택 미확정"}</h3>
            <p>
              {"하나씩 확인　"}
              {U.checks.join(" / ") || "미완료"}
            </p>
            {U.help && <small>{"도움 사용"}</small>}
          </div>
        ))}
      </div>
      <footer className="review-actions">
        <button className="soft" onClick={() => navigate(6)}>
          {"일지 보기"}
        </button>
        {approved ? (
          <button className="main" onClick={() => navigate(3)}>
            {"로드맵 보기 "}
            <ArrowRightIcon />
          </button>
        ) : n ? (
          <button
            className="main"
            onClick={() => {
              (e(false), a(true));
            }}
          >
            {"배정안 검토 "}
            <ArrowRightIcon />
          </button>
        ) : null}
      </footer>
      {!n && <FollowUp date={date} save={save} go={navigate} again={true} />}
      {h && (
        <LegacyModal label="12주 배정안 검토" close={() => a(false)}>
          <p>{"박영자　B034　 /　 필수 기능 19개 확인"}</p>
          <small>
            {"기존 가상 기록 18개와 이번 계획 기능 1개를 반영했습니다."}
          </small>
          <div className="proof-summary">
            <h3>
              {"집행기능　"}
              {gt.units[5]}
              {"단위"}
            </h3>
            <p>
              {"중점 "}
              {planGroups[0][5].length}
              {"개 ÷ 필수 "}
              {lk[5].length}
              {"개에 1을 더해 가중치 "}
              {gt.weights[5].toFixed(2)}
              {"를 적용했습니다."}
            </p>
          </div>
          <PlanTotals post={0} />
          <p>
            {
              "계획은 별도 장면에서 두 목적을 나눠 제시하면 해결한 가상 기록에 따라 기초로 시작합니다."
            }
          </p>
          {b && (
            <p role="alert">
              {"저장 실패. 판본과 저장 공간을 확인한 뒤 다시 시도해 주세요."}
            </p>
          )}
          <footer>
            <button className="soft" data-first={true} onClick={() => a(false)}>
              {"돌아가기"}
            </button>
            <button className="main" onClick={Y}>
              {"검토 완료 및 편성"}
            </button>
          </footer>
        </LegacyModal>
      )}
    </React.Fragment>
  ) : (
    <FollowUp date={date} save={save} go={navigate} />
  );
}
function FollowUp({ date, save, go: navigate, again = false }) {
  const [G, h] = React.useState(false),
    [a, b] = React.useState(date || ""),
    [e, i] = React.useState(false),
    n = new Date(),
    Y = new Date(n.getTime() - n.getTimezoneOffset() * 6e4)
      .toISOString()
      .slice(0, 10);
  return (
    <React.Fragment>
      {!again && (
        <div className="warn">
          <header>
            <h3>{"계획 기능을 한 번 더 확인해 주세요"}</h3>
            <b>{"필수 기능 19개 중 18개 확인"}</b>
          </header>
          <p>
            {"장보기와 다른 장면에서 확인할 때까지 학습지 편성은 보류됩니다."}
          </p>
        </div>
      )}
      <div className="follow">
        <CalendarBlankIcon />
        <div>
          <small>
            {"다음 관찰　/　"}
            {again ? "새 활동 필요" : "소풍 준비"}
          </small>
          <h3>{date ? date.replaceAll("-", ". ") : "일정을 정해 주세요"}</h3>
        </div>
        <button
          className="soft"
          onClick={() => {
            (b(date || ""), i(false), h(true));
          }}
        >
          {date ? "관찰 일정 변경" : "추가 관찰 예약"}
        </button>
      </div>
      <footer className="review-actions">
        {again ? null : (
          <button className="soft" onClick={() => navigate(6)}>
            {"일지 보기"}
          </button>
        )}
        {!again && (
          <button className="main" onClick={() => navigate(1)}>
            {"소풍 준비 시작 "}
            <PlayIcon />
          </button>
        )}
      </footer>
      {date && (
        <p role="status" className="teal">
          {"관찰 일정을 이 기기에 저장했습니다."}
        </p>
      )}
      {G && (
        <LegacyModal label="추가 관찰 예약" close={() => h(false)}>
          <h3>{"박영자　B034"}</h3>
          <p>
            {again
              ? "이미 본 소풍 과제는 제외하고 새 활동으로 확인합니다."
              : "소풍 준비에 필요한 물건을 어떻게 고르는지 확인합니다."}
          </p>
          <form
            onSubmit={(x) => {
              (x.preventDefault(),
                !(!a || a < Y) &&
                  (save({
                    observation: a,
                  })
                    ? h(false)
                    : i(true)));
            }}
          >
            <label>
              {"관찰 날짜"}
              <input
                type="date"
                min={Y}
                required={true}
                value={a}
                onChange={(x) => b(x.target.value)}
              />
            </label>
            <p>
              <small>{"이 기기에만 저장되며 알림은 발송되지 않습니다."}</small>
            </p>
            {e && (
              <p role="alert">
                {"일정을 저장하지 못했습니다. 다시 시도해 주세요."}
              </p>
            )}
            <footer>
              <button type="button" className="soft" onClick={() => h(false)}>
                {"취소"}
              </button>
              <button type="submit" className="main" disabled={!a || a < Y}>
                {"일정 저장"}
              </button>
            </footer>
          </form>
        </LegacyModal>
      )}
    </React.Fragment>
  );
}
function LegacyResults({
  idx: index,
  go: navigate,
  latest,
  date,
  save,
  trial,
  approved,
}) {
  const [b, e] = React.useState(5),
    i = index === 1 && !approved,
    n = (latest == null ? void 0 : latest.answer) || [],
    Y = n.includes("우산") || n.includes("우비"),
    x = n.includes("장바구니"),
    U =
      (latest == null ? void 0 : latest.action) === "선택 확정"
        ? (Y && x
            ? "두 용도 모두 선택"
            : Y
              ? "물건 담기 확인 필요"
              : x
                ? "비 피하기 확인 필요"
                : "두 용도 확인 필요") + (latest.help ? " / 도움 사용" : "")
        : latest == null
          ? void 0
          : latest.action;
  return (
    <React.Fragment>
      <header className="heading">
        <h1>{"테스트 결과"}</h1>
        {index !== 1 ? (
          <span className="tag">{"최초 관찰"}</span>
        ) : (
          trial && (
            <small>
              {approved || ZC(trial)
                ? "필수 기능 19개 확인"
                : "필수 기능 18개 확인"}
            </small>
          )
        )}
      </header>
      {latest && (
        <button className="notice" onClick={() => navigate(6)}>
          {"최근 장보기　"}
          {U}{" "}
          <span>
            {"일지 보기 "}
            <CaretRightIcon />
          </span>
        </button>
      )}
      {index === 1 && (
        <Observation
          trial={trial}
          approved={approved}
          go={navigate}
          save={save}
          date={date}
        />
      )}
      {!i && (
        <div className="split">
          <section>
            <h3>
              {"중점 연습 7개 "}
              <small>{"/ 필수 기능 19개"}</small>
            </h3>
            {bk.map((l, c) => (
              <button
                key={l}
                className="line"
                aria-pressed={c === b}
                onClick={() => e(c)}
              >
                {l}
                <small>
                  {lk[c].length}
                  {"개 중 "}
                  {planGroups[0][c].length}
                  {"개 중점"}
                </small>
                <CaretRightIcon />
              </button>
            ))}
          </section>
          <section className="inset">
            <h2>{bk[b]}</h2>
            {lk[b].map((l) => (
              <header key={l} className="item">
                {l}
                <b className={planGroups[0][b].includes(l) ? "teal" : "muted"}>
                  {planGroups[0][b].includes(l) ? "중점 연습" : "유지 연습"}
                </b>
              </header>
            ))}
            <details open={b === 5}>
              <summary>{"관찰 근거"}</summary>
              <p>
                {index === 1 && b === 5
                  ? "두 물건을 함께 고를 때 한 가지 용도만 선택했습니다. 순서화와 억제는 이전 관찰을 반영했습니다."
                  : [
                      "요청이 모호할 때 원하는 종류를 다시 묻는 연습을 배정했습니다.",
                      "위치와 관계를 보고 같은 모양을 구성했습니다.",
                      "시간과 장소, 현재 상황을 구별했습니다.",
                      "들은 순서를 거꾸로 바꾸는 활동을 중점으로 배정했습니다.",
                      "다른 그림이 섞이면 목표를 다시 확인했습니다.",
                      "12월 14일 장보기와 16일 소풍 준비에서 두 목적을 나눠 제시하자 준비물을 골랐습니다.",
                    ][b]}
              </p>
            </details>
          </section>
        </div>
      )}
      {index !== 1 && (
        <footer>
          <small>{"학습 지원용 가상 기록"}</small>
          <button
            className={i ? "soft" : "main"}
            onClick={() => navigate(i ? 6 : 3)}
          >
            {i ? "일지 보기" : "로드맵 보기"}
            <ArrowRightIcon />
          </button>
        </footer>
      )}
    </React.Fragment>
  );
}
function Roadmap({ post, w: record, go: navigate, compare }) {
  const [G, h] = React.useState(null);
  return (
    <React.Fragment>
      <header className="heading">
        <h1>{"12주 학습 로드맵"}</h1>
        <button className="soft" onClick={compare}>
          {post ? "점검 전후 비교" : "주차별 계획"}
          <CaretRightIcon />
        </button>
      </header>
      <div className="split">
        <section>
          <header>
            <h3>{"영역별 연습량"}</h3>
            <small>{"전체 24단위"}</small>
          </header>
          {bk.map((a, b) => (
            <button key={a} className="bar" onClick={() => h(b)}>
              {a}
              <meter min="0" max="6" value={q2(b, post)} />
              <b>
                {q2(b, post)}
                {"단위"}
              </b>
              <CaretRightIcon />
            </button>
          ))}
        </section>
        <section className="inset">
          <header>
            <h2>
              {record}
              {"주차"}
            </h2>
            <small>{"활동 6개"}</small>
          </header>
          {[0, 1].map((a) => {
            let b = F2(record, a, post);
            return (
              <div key={a} className="desc">
                <b className="teal">
                  {a + 1}
                  {"단위　"}
                  {It(b)}
                </b>
                <p>{b.items.map((e) => e.name).join(" / ")}</p>
              </div>
            );
          })}
          <button className="soft" onClick={compare}>
            {"다른 주차 보기"}
            <CaretRightIcon />
          </button>
        </section>
      </div>
      <footer>
        <small>
          {post ? "6주 점검 후" : "최초 배정"}
          {"　 /　 72개 활동"}
        </small>
        <button className="main" onClick={() => navigate(4)}>
          {"학습지 구성 "}
          <ArrowRightIcon />
        </button>
      </footer>
      {G !== null && (
        <LegacyModal label={bk[G] + " 배정 근거"} close={() => h(null)}>
          <h3>
            {"가중치"}{" "}
            {(1 + planGroups[post][G].length / lk[G].length).toFixed(3)}
          </h3>
          <p>
            {"1 + 중점 기능 "}
            {planGroups[post][G].length}
            {"개 ÷ 필수 기능"} {lk[G].length}
            {"개"}
          </p>
          <PlanTotals post={post} />
          <p>
            {post
              ? "배부한 12단위를 유지하고 남은 12단위에 가중치를 적용했습니다."
              : "가중치 비율로 24단위를 나누고 남는 수량은 소수 부분이 큰 영역부터 배정합니다."}
          </p>
        </LegacyModal>
      )}
    </React.Fragment>
  );
}
function Eh(C, I) {
  return [...new Set([...Object.keys(C), ...Object.keys(I)])].filter(
    (w) => !!C[w] != !!I[w],
  );
}
function LegacyPlan({
  post,
  w: record,
  change,
  edit,
  save,
  draft,
  saved,
  produce,
  go: navigate,
  settings,
  adjust,
}) {
  var K;
  const Y = post && record < 7,
    [x, U] = React.useState(false),
    l = m2(post, produce ? saved : draft, settings),
    c = Eh(draft, saved),
    V = Number((K = c[0]) == null ? void 0 : K.split("-")[0]),
    H = (W) => (
      <div className="split">
        {[0, 1].map((j) => {
          let z = F2(record, j, post);
          return (
            <section key={record + "-" + j}>
              <h3>
                {j + 1}
                {"단위　"}
                {It(z)}
              </h3>
              {z.items.map((L) => {
                var f;
                let u = record + "-" + j + L.id,
                  $ = (produce ? saved : draft)[u],
                  CA =
                    activityBank[
                      (f =
                        l.blocks[2 * record - 2 + j].items[
                          z.items.indexOf(L)
                        ]) == null
                        ? void 0
                        : f.id
                    ],
                  GA = CA
                    ? [CA.title, CA.prompt, CA.guide]
                    : ["원고 연결 필요", L.id, "제작 보류"];
                return (
                  <details
                    key={u}
                    className="activity"
                    open={W ? true : void 0}
                  >
                    <summary>
                      {GA[0]} {c.includes(u) && !produce && <em>{"교체"}</em>}
                      <small>{Sh[L.level]}</small>
                    </summary>
                    <b>
                      {L.name}
                      {"　/　"}
                      {CA == null ? void 0 : CA.method}
                      {"　/　"}
                      {(CA == null ? void 0 : CA.id) || L.id}
                    </b>
                    {(CA == null ? void 0 : CA.code) === "M5" ? (
                      _a(CA).map((P) => (
                        <p key={P.stage}>
                          <b>{P.stage}</b>
                          {"　"}
                          {P.text}
                        </p>
                      ))
                    ) : (
                      <p>{GA[1]}</p>
                    )}
                    <p>
                      {"안내자　"}
                      {GA[2]}
                    </p>
                    {CA && (
                      <small>
                        {"검토 초안 "}
                        {CA.version}
                        {"　/　검사 "}
                        {sampleProfiles[0][CA.code].proof.join(", ")}
                      </small>
                    )}
                    {!W &&
                      !Y &&
                      (L.id === "E1-A-01" ? (
                        <button
                          className="soft"
                          onClick={() => {
                            const P = {
                              ...draft,
                            };
                            ($ ? delete P[u] : (P[u] = true), edit(P));
                          }}
                        >
                          {$
                            ? "원래 활동으로 되돌리기"
                            : "여행 준비물 고르기로 교체"}
                        </button>
                      ) : (
                        <small>{"같은 조건의 교체 후보가 없습니다."}</small>
                      ))}
                  </details>
                );
              })}
            </section>
          );
        })}
      </div>
    );
  return (
    <React.Fragment>
      <header className="heading">
        <h1>{produce ? "맞춤형 학습지 제작" : "학습지 구성"}</h1>
        <small>
          {produce
            ? "출력 유형 대기"
            : post && record > 6
              ? "점검 후 6개 활동"
              : yb[record - 1]}
        </small>
      </header>
      {produce && (
        <React.Fragment>
          <div className="inset">
            <h2>{"12주　 /　 24단위　 /　 72개 활동"}</h2>
            <p>
              {l.ready
                ? "원고와 해설 72쌍 연결 완료. 편집 승인과 출력 유형을 기다리고 있습니다."
                : l.issues.join(" / ")}
            </p>
          </div>
        </React.Fragment>
      )}
      <PlanReview w={record} change={change} post={post} locked={Y} />
      {!produce && (
        <details className="alt">
          <summary>
            {"응답 방법 조정　"}
            {Object.values(settings).filter(Boolean).length}
            {"개 적용"}
          </summary>
          <p>
            {
              "미배부 활동에 적용합니다. 대체 응답은 연습용이며 검사 점수에 반영하지 않습니다."
            }
          </p>
          {[
            ["silent", "말하기를 카드 전달과 짚기로 바꾸기"],
            ["noWrite", "순서 쓰기를 그림 놓기로 바꾸기"],
            ["exclude", "2주차 찻잔에 제외 조건 적용"],
          ].map(([W, j]) => (
            <label key={W}>
              <input
                type="checkbox"
                checked={!!settings[W]}
                onChange={(z) =>
                  adjust({
                    ...settings,
                    [W]: z.target.checked,
                  })
                }
              />
              {j}
            </label>
          ))}
          <small>
            {"조정한 설정은 즉시 저장됩니다. 배부한 단위는 그대로 유지합니다."}
          </small>
        </details>
      )}
      {!l.ready && <p role="alert">{l.issues.join(" / ")}</p>}
      {!produce && c.length > 0 && (
        <div className="dirty" role="status">
          <b>
            {"저장 전 변경 "}
            {c.length}
            {"건"}
          </b>
          <button onClick={() => change(V)}>
            {V}
            {"주차 확인"}
            <CaretRightIcon />
          </button>
        </div>
      )}
      {!produce && H(false)}
      <footer className="sheet-actions">
        {produce ? (
          <React.Fragment>
            <button className="soft" onClick={() => navigate(4)}>
              {"구성으로"}
            </button>
            <button className="main" onClick={() => U(true)}>
              {"저장한 원고 보기"}
            </button>
            <button disabled={true}>{"PDF 만들기"}</button>
          </React.Fragment>
        ) : (
          <React.Fragment>
            <button className="soft" onClick={() => U(true)}>
              {"원고 미리보기"}
            </button>
            <button className="main" onClick={save}>
              {Y ? "제작 상태 보기" : "구성안 저장"}
              <CaretRightIcon />
            </button>
          </React.Fragment>
        )}
      </footer>
      {x && (
        <LegacyModal
          label={record + "주차 원고와 해설"}
          close={() => U(false)}
          extra="wide"
        >
          {!produce && c.length > 0 && (
            <p className="teal">{"저장 전 구성안입니다."}</p>
          )}
          {H(true)}
          <small>
            {"가상 원고 예시입니다. 최종 인쇄 서식은 추후 적용합니다."}
          </small>
        </LegacyModal>
      )}
    </React.Fragment>
  );
}
const Sl = [
  {
    date: "12월 16일",
    label: "소풍 준비",
    action: "선택 확정",
    events: [
      {
        t: "10:11",
        msg: "도움 제공",
      },
      {
        t: "10:12",
        msg: "선택 확정",
      },
    ],
  },
  {
    date: "12월 14일",
    label: "장보기",
    action: "선택 확정",
    events: [
      {
        t: "10:03",
        msg: "장바구니 선택",
      },
      {
        t: "10:04",
        msg: "두 목적 나누기 도움",
      },
    ],
  },
  {
    date: "12월 13일",
    label: "종이 학습지 배부",
    action: "수행 미확인",
    events: [],
  },
];
function CaseHistory({ logs, update, notes, setNotes }) {
  const [G, h] = React.useState("전체"),
    [a, b] = React.useState(null),
    [e, i] = React.useState(null),
    n = notes || {},
    Y = setNotes || (() => {});
  function x(U) {
    let l = logs.map((c, V) =>
      V === U
        ? {
            ...c,
            notes: [...(c.notes || []), n[U].trim()],
          }
        : c,
    );
    if (!update(l)) {
      (b(U), i(null));
      return;
    }
    (Y({
      ...n,
      [U]: "",
    }),
      b(null),
      i(U));
  }
  return (
    <React.Fragment>
      <header className="heading">
        <h1>{"학습 일지"}</h1>
        <select
          aria-label="일지 필터"
          value={G}
          onChange={(U) => h(U.target.value)}
        >
          {["전체", "앱 활동", "종이 배부"].map((U) => (
            <option key={U}>{U}</option>
          ))}
        </select>
      </header>
      {logs.map((U, l) => {
        var c, V, H, K;
        return G !== "전체" &&
          G !== (U.events.length ? "앱 활동" : "종이 배부") ? null : (
          <details key={l} className="log">
            <summary>
              <small>{U.date}</small> {U.label}
              <b className="teal">{U.action}</b>
            </summary>
            {["본 활동", "연습"].map((W) => {
              const j = U.events.filter(
                (L) => L.msg.startsWith("연습 / ") === (W === "연습"),
              );
              if (!j.length) return null;
              const z = (
                <ol className="events">
                  {j.map((L, u) => (
                    <li key={u}>
                      <time>{L.t}</time>
                      <span>{L.msg.replace(/^(연습|본 활동) \/ /, "")}</span>
                    </li>
                  ))}
                </ol>
              );
              return W === "연습" ? (
                <details key={W} className="practice-log">
                  <summary>
                    {"연습 기록 "}
                    {j.length}
                    {"건　/　평가 제외"}
                  </summary>
                  {z}
                </details>
              ) : (
                <React.Fragment key={W}>{z}</React.Fragment>
              );
            })}
            {((V = (c = U.opt) == null ? void 0 : c.regions) == null
              ? void 0
              : V.enabled) && (
              <p>
                {"보기 위치별 터치 수　"}
                {[1, 2, 3, 4]
                  .map(
                    (W) => W + "번 " + (U.opt.regions.summary[W] || 0) + "회",
                  )
                  .join(" / ")}
              </p>
            )}
            {U.sid && (
              <p className="teal">
                {enableLocalSync
                  ? y2(U)
                    ? "전송 대기"
                    : "전송 완료"
                  : "기기 저장"}
                {"　/　"}
                {U.events.length}
                {"건"}
              </p>
            )}
            {(H = U.notes) == null
              ? void 0
              : H.map((W, j) => (
                  <p key={j} className="savednote">
                    <b>{j ? "정정 " + j : "보충"}</b>
                    {"　"}
                    {W}
                  </p>
                ))}
            <label>
              {"안내자 보충 기록"}
              <input
                value={n[l] || ""}
                onChange={(W) => {
                  (i(null),
                    Y({
                      ...n,
                      [l]: W.target.value,
                    }));
                }}
                placeholder="제공한 단서와 시점만 적어 주세요"
              />
            </label>
            <header>
              {a === l ? (
                <b role="alert">{"저장 실패. 입력한 내용을 유지했습니다."}</b>
              ) : e === l ? (
                <b className="teal" role="status">
                  {"저장 완료"}
                </b>
              ) : (
                <small>{"시연용 기록만 입력해 주세요."}</small>
              )}
              <button
                disabled={!((K = n[l]) != null && K.trim())}
                className="soft"
                onClick={() => x(l)}
              >
                {a === l ? "다시 저장" : U.notes ? "정정 추가" : "보충 저장"}
              </button>
            </header>
          </details>
        );
      })}
      {!logs.some(
        (U) =>
          G === "전체" || G === (U.events.length ? "앱 활동" : "종이 배부"),
      ) && <p>{"조건에 맞는 기록이 없습니다."}</p>}
      <p className="muted">
        {"이 기기의 시연 기록입니다. 연습은 평가에서 제외합니다."}
      </p>
    </React.Fragment>
  );
}
function kl(C = {}) {
  var h, a, b, e, i, n;
  const I =
      (h = C.logs) == null ? void 0 : h.find((Y) => Y.task === "101" && Y.id),
    w =
      I &&
      (a = C.logs) != null &&
      a.some((Y) => {
        var x;
        return Y.task === "67" && ((x = Y.notes) == null ? void 0 : x.length);
      })
        ? {
            ...I,
            notes: ["첫날 기록 보충"],
          }
        : I,
    M = !!w && ZC(w),
    G =
      M &&
      ((b = C.approval) == null ? void 0 : b.id) === w.id &&
      ((e = C.approval) == null ? void 0 : e.version) === "E1-R2" &&
      ((n = (i = C.approval) == null ? void 0 : i.units) == null
        ? void 0
        : n.join(",")) === gt.units.join(",");
  return {
    trial: w,
    approved: G,
    tag: G ? "편성 완료" : M ? "검토 대기" : "추가 관찰",
  };
}
function readCases() {
  try {
    return JSON.parse(localStorage.getItem(legacyKey)) || {};
  } catch {
    return {};
  }
}
function LegacyCases() {
  var DS;
  const [C, I] = React.useState({}),
    [w, M] = React.useState(readCases),
    [G, h] = React.useState(0),
    [a, b] = React.useState(0),
    [e, i] = React.useState(11),
    [n, Y] = React.useState(0),
    [x, U] = React.useState(""),
    [l, c] = React.useState(""),
    [V, H] = React.useState("전체"),
    [K, W] = React.useState({}),
    [j, z] = React.useState(null),
    [L, u] = React.useState(""),
    [$, CA] = React.useState(false),
    [GA, f] = React.useState(false),
    [, P] = React.useState(0),
    [DA, pA] = React.useState(false);
  React.useEffect(() => {
    if (enableLocalSync) {
      const v = setInterval(() => P((HA) => HA + 1), 900);
      return () => clearInterval(v);
    }
  }, []);
  const [OA, d] = d2[G],
    y = w[d] || {},
    EA = +(G === 0),
    bA = y.saved || {},
    iA =
      y.logs ||
      (EA
        ? Sl
        : G === 1
          ? [
              {
                label: "비 오는 날 장보기",
                ...nC,
                date: "2026. 12. 14.",
                action: "선택 확정",
                events: [
                  {
                    t: "14:05",
                    msg: "본 활동 / 우산과 우비 선택",
                  },
                  {
                    t: "14:06",
                    msg: "본 활동 / 하나씩 확인한 결과는 우산과 장바구니",
                  },
                ],
              },
            ]
          : []),
    { trial: R, approved: F, tag: _ } = kl(w.B034),
    SA = G === 1 && !F,
    MA = G === 1 && (F || !!R),
    JA = d2.map((v, HA) => (HA === 1 ? [v[0], v[1], _, v[3]] : v)),
    X = loadAttempt(d),
    BA = X && !iA.some((v) => v.sid === X.sid) ? X : null,
    QA = (v) => {
      var US;
      if (v.saved && !m2(EA, v.saved, v.prefs || y.prefs).ready)
        return (u("원고 연결을 다시 확인해 주세요."), false);
      if (JSON.stringify(readCases()[d] || {}) !== JSON.stringify(y))
        return (
          M(readCases()),
          u(
            "다른 창에서 기록이 바뀌었습니다. 이전 승인을 멈췄습니다. 새로고침 후 다시 검토해 주세요.",
          ),
          false
        );
      if (v.approval && !ZC(R)) return false;
      if (v.saved) {
        const ok = m2(EA, v.saved, v.prefs || y.prefs);
        v = {
          ...v,
          manifest: {
            subject: d,
            cycle: "C1",
            revision: (y.rev || 0) + 1,
            observation:
              ((US = y.approval) == null ? void 0 : US.id) || "example",
            items: ok.blocks.flatMap((UJ) =>
              UJ.items.map((gE) => activityBank[gE.id]),
            ),
          },
        };
      }
      const HA = {
        ...readCases(),
        [d]: {
          ...y,
          ...v,
          rev: (y.rev || 0) + 1,
        },
      };
      try {
        return (
          localStorage.setItem(legacyKey, JSON.stringify(HA)),
          M(HA),
          u(""),
          true
        );
      } catch {
        return (u("저장 공간을 확인하고 다시 시도해 주세요."), false);
      }
    },
    cA = (v) => {
      if (a === 6 && v !== 6 && Object.values(C).some((HA) => HA.trim())) {
        U("journal" + v);
        return;
      }
      if (
        !(SA && [3, 4, 5, 8].includes(v) && a !== 0) &&
        (u(""), !(v === 4 && a === 4))
      ) {
        if (a === 4 && Eh(bA, K).length && v !== 4) {
          U("leave" + v);
          return;
        }
        if (!(v === 1 && MA)) {
          if (v === 1) {
            U("start");
            return;
          }
          (b(v), window.scrollTo(0, 0));
        }
      }
    },
    CS = (v) => {
      var HA;
      (u(""),
        CA(false),
        h(v),
        i(v === 0 ? 11 : 1),
        W(((HA = w[d2[v][1]]) == null ? void 0 : HA.saved) || {}),
        Y(0),
        cA(v === 0 ? 8 : v === 1 ? 2 : 4));
    },
    wS = (v) => {
      if (
        (z(v),
        QA({
          logs: [v, ...iA.filter((HA) => HA.sid !== v.sid)],
          ...(v.task === "101"
            ? {
                observation: null,
              }
            : {}),
        }))
      ) {
        try {
          localStorage.removeItem(NC(d));
        } catch {}
        (CA(false), syncEvents(), z(null), b(9));
      }
    },
    XS = a === 8;
  return a === 1 && !j ? (
    <PicnicTest
      finish={wS}
      picnic={G === 1}
      person={d}
      restored={BA}
      regionOK={$}
    />
  ) : a === 9 || j || a === 10 ? (
    <main className="handoff">
      <section className="panel">
        <img src={logo} alt="놀이마당" />
        <h1>
          {j
            ? "저장을 마치지 못했어요"
            : a === 10
              ? "화면이 잠겼습니다"
              : "담당자에게 기기를 건네주세요"}
        </h1>
        <p>
          {j
            ? L
            : a === 10
              ? "시연용 계정으로 다시 열 수 있습니다."
              : "오늘의 활동을 저장했습니다."}
        </p>
        {a === 10 && (
          <React.Fragment>
            <button className="soft" onClick={() => f(true)}>
              {"확인 실패 시연"}
            </button>
            {GA && <p role="alert">{"확인되지 않아 잠금을 유지합니다."}</p>}
          </React.Fragment>
        )}
        <button
          className="main"
          onClick={() => {
            (f(false), j ? wS(j) : cA(a === 10 ? 0 : 2));
          }}
        >
          {j ? "다시 저장" : "담당자 확인 (시연)"}
        </button>
      </section>
    </main>
  ) : (
    <React.Fragment>
      <div className="top">
        <header>
          <button className="brand" onClick={() => cA(0)}>
            <img src={logo} alt="" />
            {"놀이마당"}
          </button>
          {XS ? (
            <button className="back" onClick={() => cA(3)}>
              <CaretLeftIcon />
              {"학습 로드맵"}
            </button>
          ) : (
            <span className="brandtitle">{"케어포"}</span>
          )}
          <small className="demo">
            {enableLocalSync ? "로컬 시험" : "가상 사례"}
          </small>
          <button className="profile" onClick={() => cA(a === 7 ? 0 : 7)}>
            <UserCircleIcon />
            {a === 7 ? "목록" : "강민정"}
          </button>
        </header>
      </div>
      <main className={"app " + (XS ? "comparing" : "")}>
        {a !== 0 && a !== 7 && (
          <nav>
            {Pb.slice(0, 7).map(([v, HA], US) => (
              <button
                key={v}
                disabled={
                  (SA && [3, 4, 5].includes(US)) ||
                  (MA && US === 1) ||
                  (G === 1 && US === 5 && !y.saved)
                }
                aria-current={US === (XS ? 3 : a) ? "page" : void 0}
                onClick={() => cA(US)}
              >
                <HA size={21} />
                {v}
              </button>
            ))}
          </nav>
        )}
        {XS ? (
          <WeekComparison
            idx={G}
            w={e}
            change={i}
            post={EA}
            view={n}
            setView={Y}
            go={cA}
          />
        ) : (
          <section className="panel work">
            {![0, 7].includes(a) && (
              <CaseHeading idx={G} statusText={G === 1 ? _ : null} />
            )}
            {a === 0 && (
              <React.Fragment>
                <header className="heading">
                  <h1>{"담당 어르신"}</h1>
                  <button className="soft" onClick={() => pA(true)}>
                    {"문항과 추천 기준"}
                  </button>
                  {DA && (
                    <LegacyModal
                      extra="wide"
                      label="문항과 추천 기준"
                      close={() => pA(false)}
                    >
                      <ScenarioPreview />
                    </LegacyModal>
                  )}
                </header>
                <div className="search">
                  <label>
                    <MagnifyingGlassIcon />
                    <input
                      type="search"
                      value={l}
                      onChange={(v) => c(v.target.value)}
                      placeholder="이름 또는 관리번호"
                      aria-label="어르신 검색"
                    />
                  </label>
                  <select
                    aria-label="상태"
                    value={V}
                    onChange={(v) => H(v.target.value)}
                  >
                    {["전체", ...JA.map((v) => v[2])].map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                  </select>
                </div>
                <div className="list">
                  {JA.map(
                    ([v, HA, US, ok], UJ) =>
                      (v + HA).includes(l.toUpperCase().trim()) &&
                      (V === "전체" || US === V) && (
                        <button
                          key={HA}
                          className="resident"
                          onClick={() => CS(UJ)}
                        >
                          <span aria-hidden="true" className="avatar">
                            {v[0]}
                          </span>
                          <b className="who">
                            {v} <small>{HA}</small>
                          </b>
                          <small className="visit">
                            <ClockIcon size={17} />
                            {ok}
                          </small>
                          <span
                            className={"tag " + (UJ === 1 && !F ? "alert" : "")}
                          >
                            {US}
                          </span>
                          <CaretRightIcon />
                        </button>
                      ),
                  )}
                  <div className="empty">
                    {"검색 결과가 없습니다."}{" "}
                    <button
                      className="soft"
                      onClick={() => {
                        (H("전체"), c(""));
                      }}
                    >
                      {"전체 보기"}
                    </button>
                  </div>
                </div>
              </React.Fragment>
            )}
            {a === 2 && (
              <LegacyResults
                idx={G}
                go={cA}
                trial={G === 1 ? R : null}
                approved={G === 1 && F}
                date={y.observation}
                save={(v) =>
                  QA(v)
                    ? (v.approval && (i(1), b(3), window.scrollTo(0, 0)), true)
                    : false
                }
                latest={
                  (DS = y.logs) == null
                    ? void 0
                    : DS.find(
                        (v) =>
                          Array.isArray(v.answer) && !v.practiceOnly && !v.task,
                      )
                }
              />
            )}
            {a === 3 && (
              <Roadmap post={EA} w={e} go={cA} compare={() => cA(8)} />
            )}
            {[4, 5].includes(a) && (
              <LegacyPlan
                w={e}
                change={i}
                post={EA}
                edit={W}
                draft={K}
                saved={bA}
                go={cA}
                produce={a === 5}
                settings={y.prefs || {}}
                adjust={(v) => {
                  m2(EA, K, v).ready
                    ? QA({
                        prefs: v,
                        ...(y.saved
                          ? {
                              saved: y.saved,
                            }
                          : {}),
                      })
                    : u("대체 원고가 부족합니다.");
                }}
                save={() => {
                  if (EA && e <= 6) {
                    cA(5);
                    return;
                  }
                  QA({
                    saved: K,
                  }) && (b(5), window.scrollTo(0, 0));
                }}
              />
            )}
            {a === 6 && (
              <CaseHistory
                notes={C}
                setNotes={I}
                logs={iA}
                update={(v) =>
                  QA({
                    logs: v,
                    ...(G === 1
                      ? {
                          approval: null,
                          previousApproval: y.approval || y.previousApproval,
                        }
                      : {}),
                  })
                }
              />
            )}
            {a === 7 && (
              <React.Fragment>
                <header className="heading">
                  <h1>{"담당자 마이페이지"}</h1>
                  <button className="soft" onClick={() => cA(0)}>
                    {"목록으로"}
                  </button>
                </header>
                <div className="profileInfo">
                  <span className="avatar">{"강"}</span>
                  <div>
                    <h2>{"강민정"}</h2>
                    <small>{"놀이마당센터 / 방문 담당자"}</small>
                  </div>
                </div>
                <details>
                  <summary>{"소속과 권한"}</summary>
                  <p>
                    {
                      "배정 어르신 3명의 학습 기록을 검토합니다. 직원 권한은 기관 관리자가 변경합니다."
                    }
                  </p>
                </details>
                <details>
                  <summary>{"내 기기"}</summary>
                  <p>
                    {enableLocalSync
                      ? "현재 기기의 시험 서버에 가상 활동만 전송합니다. 초기화는 브라우저에만 적용됩니다."
                      : "현재 브라우저에 시연 기록을 저장합니다. 기관 서버와 연결하지 않습니다."}
                  </p>
                </details>
                <header className="item">
                  <b>{"검토 알림"}</b>
                  <button
                    className="soft"
                    role="switch"
                    aria-label="검토 알림"
                    aria-checked={w.alert !== false}
                    onClick={() => {
                      let v = {
                        ...readCases(),
                        alert: w.alert === false,
                      };
                      try {
                        (localStorage.setItem(legacyKey, JSON.stringify(v)),
                          M(v),
                          u(""));
                      } catch {
                        u("변경하지 못했습니다.");
                      }
                    }}
                  >
                    {w.alert !== false ? "켜짐" : "꺼짐"}
                  </button>
                </header>
                <footer>
                  <button className="soft" onClick={() => U("reset")}>
                    {"시연 기록 초기화"}
                  </button>
                  <button className="main" onClick={() => cA(10)}>
                    <LockSimpleIcon />
                    {"기기 잠금"}
                  </button>
                </footer>
              </React.Fragment>
            )}
            {L && a !== 6 && <p role="alert">{L}</p>}
          </section>
        )}
      </main>
      {x.startsWith("journal") ? (
        <LegacyModal label="작성 중인 보충 기록이 있습니다" close={() => U("")}>
          <p>{"이동하면 저장하지 않은 내용이 사라집니다."}</p>
          <footer>
            <button
              className="danger"
              onClick={() => {
                const v = +x.slice(7);
                (I({}),
                  u(""),
                  v === 1 ? U("start") : (b(v), U(""), window.scrollTo(0, 0)));
              }}
            >
              {"버리고 이동"}
            </button>
            <button className="main" data-first={true} onClick={() => U("")}>
              {"계속 작성"}
            </button>
          </footer>
        </LegacyModal>
      ) : (
        x && (
          <LegacyModal
            label={
              x === "start"
                ? "테스트 시작"
                : x === "reset"
                  ? "시연 기록을 지울까요?"
                  : "저장하지 않은 변경이 있습니다"
            }
            close={() => U("")}
          >
            {x === "start" ? (
              <React.Fragment>
                <CaseHeading idx={G} statusText={G === 1 ? _ : null} />
                {BA && (
                  <p className="teal">
                    {"진행 중인 "}
                    {BA.phase ? "본 활동" : "연습"}
                    {"이 있습니다. 대상자를 확인하고 이어서 시작하세요."}
                  </p>
                )}
                <p>
                  {BA
                    ? "저장한 답을 불러옵니다."
                    : G === 1
                      ? "장보기 연습을 마치면 소풍 준비가 시작됩니다."
                      : "대상자를 확인한 뒤 기기를 건네주세요."}{" "}
                  {enableLocalSync
                    ? "가상 선택 기록을 이 기기의 시험 서버로 보냅니다."
                    : "선택과 도움 기록은 이 브라우저에만 저장됩니다."}
                </p>
                {!BA && (
                  <label className="region">
                    <input
                      type="checkbox"
                      checked={$}
                      onChange={(v) => CA(v.target.checked)}
                    />
                    {"이번 회차 보기 위치별 터치 수 집계에 동의합니다 (선택)"}
                  </label>
                )}
                <footer>
                  <button
                    className="main"
                    onClick={() => {
                      (U(""), window.scrollTo(0, 0), b(1));
                    }}
                  >
                    {BA ? "이어서 시작" : "연습 시작"}
                    <PlayIcon />
                  </button>
                </footer>
              </React.Fragment>
            ) : (
              <footer>
                <button className="soft" onClick={() => U("")}>
                  {"취소"}
                </button>
                <button
                  className={x === "reset" ? "main" : "danger"}
                  onClick={() => {
                    if (x === "reset") {
                      try {
                        clearLegacy();
                      } catch {
                        u("초기화하지 못했습니다.");
                        return;
                      }
                      (M({}), c(""), H("전체"), b(0));
                    } else if (x === "leave1") {
                      (W(bA), U("start"));
                      return;
                    } else b(+x.slice(5));
                    (W(bA), U(""));
                  }}
                >
                  {x === "reset" ? "초기화" : "변경 버리고 이동"}
                </button>
                {x !== "reset" && (
                  <button
                    className="main"
                    onClick={() => {
                      if (
                        !QA({
                          saved: K,
                        })
                      )
                        return;
                      const v = +x.slice(5);
                      v === 1
                        ? U("start")
                        : (U(""), b(v), window.scrollTo(0, 0));
                    }}
                  >
                    {"저장 후 이동"}
                  </button>
                )}
                {L && <p role="alert">{L}</p>}
              </footer>
            )}
          </LegacyModal>
        )
      )}
    </React.Fragment>
  );
}
export { LegacyCases };
