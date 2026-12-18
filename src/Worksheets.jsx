import { PracticeLink } from "./learning/Learning.jsx";
import referenceImages from "./data/referenceImages.json";
import React from "react";

import { domainCodes, skillCodes, skillNames } from "./allocation.jsx";
import { questionsByNumber, domainNames } from "./assessment.jsx";
import { createSheet, difficultyLabels, buildReport } from "./planning.jsx";
import { r2, PracticeSession } from "./progress.jsx";
import { ArrowRightIcon, BookOpenIcon, CaretRightIcon } from "./icons.jsx";
const referenceTopics = [
  [
    "동네 소식을 전해요",
    "하루를 준비해요",
    "시장을 둘러봐요",
    "문화센터에 가요",
    "손님을 맞아요",
    "외출할 준비를 해요",
    "도서관에서 살펴봐요",
    "빨래를 정리해요",
    "공원에서 쉬어요",
    "가족과 식사해요",
    "집을 정돈해요",
    "친구와 나들이해요",
  ],
  [
    "차를 차려요",
    "정원을 둘러봐요",
    "집 안을 정돈해요",
    "나들이 준비를 해요",
    "함께 쉴 자리를 살펴요",
    "마을 공간을 살펴요",
    "방을 정돈해요",
    "우편물을 정리해요",
    "주방과 집 안을 살펴요",
    "휴식 공간을 살펴요",
    "친구를 맞이해요",
    "다과와 시장을 살펴요",
  ],
];
const references = {
  pics: referenceImages,
  topics: referenceTopics,
};
const getDomainName = (C) => domainNames[domainCodes.indexOf(C)];
const skillLabels = {
  L1: "지시에 맞는 물건 고르기",
  L2: "도구와 쓰임 연결하기",
  L5: "빠진 정보 묻기",
  S1: "기준에서 자리 찾기",
  S2: "칸 사이 거리 비교하기",
  S4: "조건을 보고 배치하기",
  O1: "시간대 확인하기",
  O2: "현재 위치 찾기",
  O4: "지금 할 일 찾기",
  M2: "거꾸로 놓기",
  M4: "봤던 물건 찾기",
  M5: "신호에 맞춰 행동하기",
  A1: "목표만 모으기",
  A2: "끝까지 살피기",
  A4: "기준을 바꿔 읽기",
  E1: "준비물 고르기",
  E2: "순서대로 놓기",
  E3: "금지 표시 걸러내기",
  E4: "기준을 바꿔 나누기",
};
const lC = (C) => C.area.flatMap((I) => I.keys);
const pC = (C) =>
  C.done.length
    ? C.pending.length
      ? "임시 계획"
      : "검토용 계획"
    : "구성 예시";
const Mt = (C, I) =>
  C.sheets.filter((w) => w.items.some((M) => M.code === I)).map((w) => w.week);
function ResultSummary({ m: report, idx: index, go: navigate, next }) {
  var i;
  const G = report.area[index],
    h =
      G.keys[0] ||
      ((i = report.obs.find(
        (n) =>
          n.code[0] === G.a && n.seen.length && skillCodes.includes(n.code),
      )) == null
        ? void 0
        : i.code) ||
      skillCodes.find((n) => n[0] === G.a),
    a = report.lookup[h],
    b = Mt(report, h),
    e = a.seen
      .filter((n) => !report.sim.includes(n))
      .map((n) => ({
        n,
        v: a.vals[a.nums.indexOf(n)],
      }))
      .slice(-2);
  return (
    <section className="nrBox cpLead">
      <div>
        <small>
          {"전체 "}
          {report.done.length}
          {"건 기록　/　"}
          {domainNames[index]}
          {report.sim.length > 0 ? "　(미리보기 제외)" : ""}
        </small>
        <h2>
          {G.good ? (
            <React.Fragment>
              {"혼자 수행한 "}
              {G.good}
              {"문항 중 "}
              {G.matched}
              {"문항 충족"}
            </React.Fragment>
          ) : G.seen ? (
            "독립 수행을 확인해 주세요"
          ) : (
            "이 영역의 기록이 아직 없어요"
          )}
        </h2>
        <div className="cpLine">
          {e.map(({ n: item, v: value }) => (
            <span key={item}>
              {item}
              {"번 "}
              {questionsByNumber[item].role}
              {"　"}
              <b>{value == null ? "확인 필요" : value ? "충족" : "미충족"}</b>
            </span>
          ))}
          {G.seen > G.good && (
            <span>
              {"판단 제외 "}
              {G.seen - G.good}
              {"건"}
            </span>
          )}
        </div>
        {a.seen.length > 0 && (
          <div className="cpResultDetail">
            <b>
              {skillNames[h]}
              {"　/　"}
              {skillLabels[h]}
            </b>
            {e.map(({ n: item }) => (
              <div key={item}>
                {questionsByNumber[item].role}
                {"　"}
                {report.responses[item]}
              </div>
            ))}
          </div>
        )}
        <p>
          {G.keys.length
            ? "중점 연습은 " +
              G.keys.map((n) => skillLabels[n]).join(", ") +
              "입니다."
            : G.seen
              ? "현재 중점으로 배정한 기능은 없습니다."
              : "공통 연습으로 미리 볼 수 있습니다."}{" "}
          {G.seen > 0 && report.pending.length > 0
            ? "두 날짜의 수행과 단계 확인 전까지는 임시 계획입니다."
            : ""}
        </p>
      </div>
      <div className="cpCall">
        <small>
          {pC(report)}
          {"　/　가중치 "}
          {G.weight.toFixed(2)}
        </small>
        <h2>
          {domainNames[index]} {G.units}
          {"장 "}
          <small>
            {"총 "}
            {G.units * 3}
            {"활동"}
          </small>
        </h2>
        <p>
          {skillLabels[h]} {b.length}
          {"회"}
          <br />
          <small>
            {b.join(", ")}
            {"주"}
          </small>
        </p>
        <button className="main" onClick={() => navigate("plan", h)}>
          {b[0]}
          {"주 "}
          {skillLabels[h]} <ArrowRightIcon />
        </button>
        {next && (
          <button className="soft" onClick={() => navigate("home")}>
            {"전체 검사로 돌아가기"}
          </button>
        )}
      </div>
    </section>
  );
}
function ReferenceGallery({ a: areaCode = "L", n: item = 0 }) {
  const [w, M] = React.useState(areaCode === "S" ? 1 : 0),
    [G, h] = React.useState(item),
    [a, b] = React.useState(0),
    e = [
      (w ? 36 : 22) + G,
      (w ? 61 : 49) + G,
      ...[0, 12, 24].map((i) => (w ? 540 : 504) + i + G),
      w ? 48 : 34,
    ][a];
  return (
    <details className="nrBox cpAtlas">
      <summary>
        <BookOpenIcon />
        {" 첨부 원본 보기　"}
        <small>{"언어와 시공간 각 12주제"}</small>
      </summary>
      <p>
        {
          "기초 활동지와 진행자 안내가 최신본입니다. 설계안은 이전 프레임을 포함합니다. 맞춤 원고는 세부 기능에 맞춰 다시 구성했습니다."
        }
      </p>
      <div className="cpLine">
        <select
          aria-label="자료 영역"
          value={w}
          onChange={(i) => M(+i.target.value)}
        >
          <option value="0">{"언어"}</option>
          <option value="1">{"시공간"}</option>
        </select>
        <select
          aria-label="자료 주제"
          value={G}
          onChange={(i) => h(+i.target.value)}
        >
          {references.topics[w].map((i, n) => (
            <option key={n} value={n}>
              {n + 1}
              {". "}
              {i}
            </option>
          ))}
        </select>
        <select
          aria-label="원본 종류"
          value={a}
          onChange={(i) => b(+i.target.value)}
        >
          {[
            "기초 활동지",
            "기초 진행자 안내",
            "기초 설계안",
            "기본 설계안",
            "확장 설계안",
            "준비 카드",
          ].map((i, n) => (
            <option key={n} value={n}>
              {i}
            </option>
          ))}
        </select>
        <small>
          {"V1.0　"}
          {e}
          {"쪽"}
        </small>
      </div>
      <img
        loading="lazy"
        alt={references.topics[w][G] + " 첨부 원본 " + e + "쪽"}
        src={references.pics[e]}
      />
    </details>
  );
}
function ActivityContent({ view }) {
  return Array.isArray(view[0]) ? (
    <div className="cpTable">
      {view.map((I, w) => (
        <div key={w}>
          {I.map((M, G) => (
            <b key={G}>{M}</b>
          ))}
        </div>
      ))}
    </div>
  ) : (
    <div className="cpStim">
      {view.map((I, w) => (
        <span key={w}>{I}</span>
      ))}
    </div>
  );
}
function WorksheetItem({
  t: activity,
  num,
  m: report,
  book,
  guide,
  focus,
  go: navigate,
  record,
  log,
}) {
  const [i, n] = React.useState(""),
    Y = report.lookup[activity.code],
    x = i && i !== activity.level,
    U = x
      ? createSheet(book.area, book.n, [activity.code], {
          [activity.code]: {
            level: i,
          },
        }).items[0]
      : activity;
  return (
    <article className={"cpTask " + (focus === activity.code ? "mark" : "")}>
      <div className="cpHead">
        <b>
          {"0"}
          {num}
          {"　"}
          {activity.name}
        </b>
        <small>
          {activity.need ? "중점 연습　/　" : ""}
          {difficultyLabels[activity.level]}{" "}
          {activity.basis !== "단계 확인" ? "예시" : ""}
          {"　/　"}
          {activity.method.slice(3)}
        </small>
      </div>
      {x && (
        <strong className="cpCompare">
          {difficultyLabels[i]}
          {" 단계 비교용　/　저장 원고에는 반영되지 않아요"}
        </strong>
      )}
      <h3>{U.prompt}</h3>
      <ActivityContent view={U.view} />
      {guide && (
        <div className="cpAnswer">
          {U.setup && (
            <p>
              <b>{"준비"}</b>
              {"　"}
              {U.setup}
            </p>
          )}
          <p>
            <b>{"응답"}</b>
            {"　"}
            {U.answer}
          </p>
          <p>
            <b>{"도움"}</b>
            {"　"}
            {U.hint}
          </p>
          <label>
            {"난이도 비교　"}
            <select
              value={i || activity.level}
              onChange={(l) => n(l.target.value)}
            >
              {Object.entries(difficultyLabels).map(([l, c]) => (
                <option key={l} value={l}>
                  {c}
                  {l === activity.level ? " (배정)" : ""}
                </option>
              ))}
            </select>
          </label>
        </div>
      )}
      <details className="cpProof">
        <summary>
          {"검사 근거　"}
          {activity.code}
          {"　/　"}
          {Y.mid}
        </summary>
        <p>
          {activity.basis}
          {"　/　12주 중 "}
          {Mt(report, activity.code).join(", ")}
          {"주에 연습"}
        </p>
        {Y.seen.map((l) => (
          <p key={l}>
            <b>
              {l}
              {"번 "}
              {questionsByNumber[l].role}
            </b>
            {"　"}
            {questionsByNumber[l].prompt}
            <br />
            {Y.vals[Y.nums.indexOf(l)] === null
              ? "판단 제외"
              : Y.vals[Y.nums.indexOf(l)]
                ? "충족"
                : "미충족"}
          </p>
        ))}
        <button
          className="soft"
          onClick={() => navigate("report", activity.code)}
        >
          {"응답 확인 "}
          <CaretRightIcon />
        </button>
      </details>
      <div className="worksheet-learning">
        <PracticeLink
          code={activity.code}
          level={activity.level}
          outcome={record}
          source={book.week + "주차 " + book.slot + "장"}
        />
      </div>
      {log && (
        <label className="cpRecord">
          {"학습 일지　"}
          <select
            aria-label={activity.id + " 학습 일지"}
            value={record || ""}
            onChange={(l) => log(activity.id, l.target.value)}
          >
            <option value="">{"미기록"}</option>
            {r2.map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
        </label>
      )}
    </article>
  );
}
function Worksheets({ d: session, set: update, go: navigate, link, weekLink }) {
  var GA;
  const h = buildReport(session),
    a = h.pending.length,
    b = link || h.target,
    e = h.sheets.findIndex(
      (f) =>
        (!weekLink || f.week === weekLink) && f.items.some((P) => P.code === b),
    ),
    [i, n] = React.useState(link || lC(h).length ? Math.floor(e / 2) : 0),
    [Y, x] = React.useState(false),
    [U, l] = React.useState(b),
    [c, V] = React.useState(link || lC(h).length ? e % 2 : 0),
    H = React.useRef(null),
    K = h.sheets[2 * i + c],
    W = h.sheets.slice(i * 2, i * 2 + 2),
    j = lC(h),
    z = ((GA = session.snapshot) == null ? void 0 : GA.version) === 10;
  function L(f) {
    const P = h.sheets.findIndex((DA) => DA.items.some((pA) => pA.code === f));
    (n(Math.floor(P / 2)),
      V(P % 2),
      l(f),
      requestAnimationFrame(() => {
        var DA;
        return (DA = H.current) == null
          ? void 0
          : DA.scrollIntoView({
              block: "start",
            });
      }));
  }
  function u() {
    update(
      {
        prepared: !a,
        snapshot: {
          version: 10,
          kind: pC(h),
          at: new Date().toISOString(),
          area: h.area,
          sheets: h.sheets,
        },
      },
      {
        kind: a ? "초안 저장" : "원고 구성안 저장",
        at: new Date().toISOString(),
      },
    );
  }
  function $(f, P) {
    update(
      {
        journal: {
          ...session.journal,
          [f]: P,
        },
      },
      {
        kind: "학습 일지",
        id: f,
        value: P,
        at: new Date().toISOString(),
      },
    );
  }
  const CA = Object.values(session.journal || {}).filter(Boolean).length;
  return (
    <React.Fragment>
      <div className="nrTitle">
        <div>
          <small>
            {pC(h)}
            {"　 /　24장　 /　72개 활동"}
          </small>
          <h1>{"담당자용 학습지 관리"}</h1>
        </div>
        <div className="cpLine">
          <button className="soft" onClick={() => navigate("report", U)}>
            {"검사 결과"}
          </button>
          {!a && !session.approved && !z ? (
            <button
              className="main"
              onClick={() =>
                update(
                  {
                    approved: true,
                  },
                  {
                    kind: "배정안 확인",
                    at: new Date().toISOString(),
                  },
                )
              }
            >
              {"배정 검토 후 구성 보기"}
            </button>
          ) : (
            <button className="main" disabled={z || !h.done.length} onClick={u}>
              {z ? "저장 완료" : a ? "초안 저장" : "구성안 저장"}
            </button>
          )}
        </div>
      </div>
      <section className="nrBox cpDist">
        <h2>
          {j.length
            ? j.length === 1
              ? skillLabels[j[0]] + "에 중점을 둡니다"
              : "중점 기능 " + j.length + "개를 반영했어요"
            : h.done.length
              ? "여섯 영역을 고르게 연습해요"
              : "검사 전 공통 구성 예시"}
        </h2>
        <div className="cpTiles">
          {h.area.map(({ a: areaCode, units, weight, keys, f: OA }, d) => (
            <button
              key={areaCode}
              aria-pressed={K.area === areaCode}
              onClick={() =>
                L(keys[0] || skillCodes.find((y) => y[0] === areaCode))
              }
            >
              <span>{domainNames[d]}</span>
              <b>
                {units}
                {"장"}
              </b>
              <i>
                <em
                  style={{
                    width: (units / 7) * 100 + "%",
                  }}
                />
              </i>
              <small>
                {"중점 "}
                {OA}
                {"　×"}
                {weight.toFixed(2)}
              </small>
            </button>
          ))}
        </div>
        {j.length > 0 && (
          <div className="cpFocus">
            {j.map((f) => (
              <button key={f} onClick={() => L(f)}>
                {skillNames[f]}
                {"　"}
                {Mt(h, f).length}
                {"회　/　"}
                {Mt(h, f).join(", ")}
                {"주 "}
                <CaretRightIcon />
              </button>
            ))}
          </div>
        )}
        <details className="cpProof">
          <summary>
            {a
              ? "추가 확인 " + a + "개　/　임시 가중치와 단계 기준"
              : "19개 기능 확인　/　영역별 배정 근거"}
          </summary>
          <p>
            {
              "가중치 = 1 + 중점 수 ÷ 영역별 필수 기능 수. 중점 기능의 비율이 높은 영역부터 1주차에 배정합니다. 총 24장을 비례 배정한 뒤 소수점 아래 값이 큰 순서로 남은 장을 배분합니다."
            }
          </p>
          {a > 0 && (
            <p>
              {
                "첫날 목표 미충족과 독립 비교 충족이 함께 관찰되면 중점으로 가정합니다. 두 번째 날의 미리보기는 제외합니다. 단계 미정은 중점에 기초 예시를, 그 외에는 기본 예시를 넣습니다. 미수행은 유지 판정에 포함하지 않습니다."
              }
            </p>
          )}
          <div className="cpDetails">
            {h.area.map((f) => (
              <div key={f.a}>
                <b>
                  {getDomainName(f.a)}
                  {"　"}
                  {f.f}
                  {" / "}
                  {f.a === "E" ? 4 : 3}
                </b>
                {skillCodes
                  .filter((P) => P[0] === f.a)
                  .map((P) => (
                    <button key={P} onClick={() => L(P)}>
                      {skillNames[P]}
                      {"　"}
                      {h.lookup[P].mid}
                      {h.lookup[P].need !== null && !session.levels[P]
                        ? " / 단계 미정"
                        : ""}
                      {" ›"}
                    </button>
                  ))}
              </div>
            ))}
          </div>
        </details>
        <details className="cpProof">
          <summary>{"12주 전체 일정 보기"}</summary>
          <div className="cpCalendar">
            {h.sheets.map((f, P) => (
              <button
                key={P}
                onClick={() => {
                  (n(f.week - 1), V(P % 2), l(""), H.current.scrollIntoView());
                }}
              >
                <small>
                  {f.week}
                  {"주 "}
                  {f.slot}
                  {"장　/　"}
                  {getDomainName(f.area)}
                </small>
                <b>{f.title}</b>
                <small>
                  {f.items
                    .map((DA) => DA.name + " " + difficultyLabels[DA.level])
                    .join(" / ")}
                </small>
              </button>
            ))}
          </div>
        </details>
      </section>
      <section ref={H} className="nrBox cpBook">
        <div className="nrRow">
          <h2>
            {i + 1}
            {"주 학습지 구성"}
          </h2>
          <button className="soft" aria-pressed={Y} onClick={() => x(!Y)}>
            {Y ? "안내 닫기" : "진행자 안내"}
          </button>
        </div>
        <div className="nrWeek">
          {Array.from(
            {
              length: 12,
            },
            (f, P) => (
              <button
                key={P}
                aria-pressed={i === P}
                onClick={() => {
                  (n(P), V(0), l(""));
                }}
              >
                {P + 1}
                {"주"}
              </button>
            ),
          )}
        </div>
        <div className="cpPair">
          {W.map((f, P) => (
            <button
              key={P}
              aria-pressed={c === P}
              onClick={() => {
                (V(P), l(""));
              }}
            >
              <small>
                {P + 1}
                {"장　"}
                {getDomainName(f.area)}
              </small>
              <b>{f.title}</b>
            </button>
          ))}
        </div>
        {z && (
          <PracticeSession
            key={K.items[0].id}
            d={session}
            set={update}
            active={K}
            go={navigate}
          />
        )}
        <div className="cpLine cpHint">
          <small>
            {"LS".includes(K.area) ? "첨부 주제 응용" : "신규 확장 원고"}
            {"　/　"}
            {K.items.some((f) => f.basis !== "단계 확인")
              ? "미확정 단계는 예시로 표시합니다."
              : "모든 단계 확인"}{" "}
          </small>
        </div>
        {U &&
          K.items.some((f) => f.code === U) &&
          h.lookup[U].seen.length > 0 && (
            <div className="cpTrace">
              <b>
                {skillNames[U]}
                {"　/　"}
                {h.lookup[U].mid}
              </b>
              {"　"}
              {skillLabels[U]} {Mt(h, U).length}
              {"회　"}
              <small>
                {h.lookup[U].seen.map((f) => f + "번").join(", ")}
                {" 근거"}
              </small>
            </div>
          )}
        {Y && (
          <p className="cpTip">
            {
              "각 활동은 따로 시작하세요. 먼저 반응을 기다리고 한 번에 한 가지 단서만 주세요. 쓰기나 조작이 어렵다면 본인이 짚거나 말한 대로 옮겨 주세요. 피곤하면 쉽니다."
            }
          </p>
        )}
        <div
          className={
            "cpSheet " + (!Y && K.items[0].level === "A" ? "base" : "")
          }
        >
          {K.items.map((f, P) => {
            var DA;
            return (
              <WorksheetItem
                key={f.id}
                t={f}
                num={P + 1}
                m={h}
                book={K}
                guide={Y}
                focus={U}
                go={navigate}
                record={(DA = session.journal) == null ? void 0 : DA[f.id]}
                log={z ? $ : null}
              />
            );
          })}
        </div>
        <div className="cpFoot">
          <small>
            {z
              ? "학습 일지 " + CA + " / 72개 기록"
              : "구성을 저장하면 활동마다 일지를 남길 수 있습니다."}
          </small>
          <button
            className="soft"
            onClick={() => {
              const f = (2 * i + c + 1) % 24;
              (n(Math.floor(f / 2)),
                V(f % 2),
                l(""),
                H.current.scrollIntoView());
            }}
          >
            {c ? (i === 11 ? "첫 주로" : "다음 주") : "두 번째 장"}{" "}
            <ArrowRightIcon />
          </button>
        </div>
      </section>
      <ReferenceGallery
        key={K.area + K.n}
        a={K.area}
        n={"LS".includes(K.area) ? K.n : 0}
      />
      <p className="cpEnd">
        {
          "검토용 원고입니다. 새 응답이나 판정 변경 시 구성을 다시 계산합니다. 이전 학습 기록은 활동 일지에 보관합니다."
        }
      </p>
    </React.Fragment>
  );
}
export { ResultSummary, Worksheets, skillLabels };
