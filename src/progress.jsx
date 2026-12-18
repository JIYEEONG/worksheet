import { PracticeLink } from "./learning/Learning.jsx";
import React from "react";
import { HandPalmIcon, CheckIcon } from "./icons.jsx";

import { domainCodes, skillCodes, skillNames } from "./allocation.jsx";
import { domainNames } from "./assessment.jsx";
import { difficultyLabels } from "./planning.jsx";
const r2 = ["혼자 완료", "도움 후 완료", "다음에 계속", "건너뜀"];
const Sw = (C) =>
  domainNames[domainCodes.indexOf(C[0])] + " / " + skillNames[C];
const Yw = () => new Date().toISOString();
const iY = (C) => r2.slice(0, 2).includes(C);
const V2 = (C) => {
  const I = C.filter((M) => iY(M.result)).length,
    w = C.filter((M) => M.result === r2[0]).length;
  return {
    total: I,
    solo: w,
    pct: I ? Math.round((100 * w) / I) : null,
  };
};
function ProgressReport({ d: session, go: navigate }) {
  var l;
  const w = session.snapshot,
    M = ((w == null ? void 0 : w.sheets) || []).flatMap((c) =>
      c.items.map((V) => {
        var H, K;
        return {
          ...V,
          week: c.week,
          slot: c.slot,
          title: c.title,
          result: (H = session.journal) == null ? void 0 : H[V.id],
          shown: (K = session.shown) == null ? void 0 : K[c.items[0].id],
        };
      }),
    ),
    [G, h] = React.useState(() => {
      var c, V;
      return (
        ((c = M.find((H) => H.need)) == null ? void 0 : c.code) ||
        ((V = M.find((H) => H.result)) == null ? void 0 : V.code) ||
        "L1"
      );
    });
  if (!w)
    return (
      <section className="nrBox">
        <h2>{"12주 학습 추이"}</h2>
        <p>
          {
            "학습 계획을 저장하면 기능별로 혼자 한 활동과 도움이 필요했던 활동을 비교할 수 있어요."
          }
        </p>
        <button className="main" onClick={() => navigate("plan")}>
          {"학습 계획 보기"}
        </button>
      </section>
    );
  const a = M.filter((c) => c.code === G),
    b = difficultyLabels[(l = a[0]) == null ? void 0 : l.level],
    e = V2(a.filter((c) => c.week <= 6)),
    i = V2(a.filter((c) => c.week > 6)),
    n = e.total && i.total,
    Y = a.find((c) => !c.result || c.result === r2[2]),
    x = V2(M),
    U = M.filter((c) => c.shown).length / 3;
  return (
    <section className="nrBox cpTrend">
      <div className="nrRow">
        <h2>{"12주 학습 추이"}</h2>
        <small>{session.prepared ? "검토한 계획" : "임시 계획 체험"}</small>
      </div>
      <div className="cpNumbers">
        {[
          [session.prepared ? "화면 제공" : "화면 시연", U + " / 24장"],
          ["학습 완료", x.total + " / 72개"],
          ["혼자 완료", x.solo + "개"],
          ["도움 후 완료", x.total - x.solo + "개"],
        ].map(([c, V]) => (
          <div key={c}>
            <small>{c}</small>
            <b>{V}</b>
          </div>
        ))}
      </div>
      <div className="cpLine">
        <select
          aria-label="추이 확인 기능"
          value={G}
          onChange={(c) => h(c.target.value)}
        >
          {skillCodes.map((c) => (
            <option key={c} value={c}>
              {Sw(c)}
              {M.some((V) => V.code === c && V.need) ? " (중점)" : ""}
            </option>
          ))}
        </select>
        <span>
          {b}
          {session.prepared ? "" : " 예시"}
        </span>
        <button className="soft" onClick={() => navigate("report", G)}>
          {"검사 근거"}
        </button>
      </div>
      <div className="cpBars">
        {[e, i].map(({ total, solo, pct }, K) => (
          <div key={K}>
            <div className="nrRow">
              <b>{K ? "7~12주" : "1~6주"}</b>
              <strong>
                {total
                  ? "혼자 " + solo + " / " + total + "회"
                  : "완료 기록 없음"}
              </strong>
            </div>
            <div className={"cpMeter " + (total ? "used" : "")}>
              <i
                style={{
                  width: (pct || 0) + "%",
                }}
              />
            </div>
            <small>
              {total
                ? "혼자 " + pct + "%　/　도움 후 " + (total - solo) + "회"
                : "기록 대기"}
            </small>
          </div>
        ))}
      </div>
      <p>
        {n
          ? "혼자 완료한 비율이 " +
            (e.pct === i.pct
              ? "같습니다."
              : Math.abs(i.pct - e.pct) +
                "%p " +
                (i.pct > e.pct ? "높아졌습니다." : "낮아졌습니다."))
          : "두 기간에 완료 기록이 있어야 비율을 비교할 수 있어요."}{" "}
        <small>
          {
            "완료한 활동만 비교합니다. 상황과 주제에 따라 수행은 달라질 수 있습니다."
          }
        </small>
      </p>
      <PracticeLink
        code={G}
        level={a[0]?.level}
        outcome={a.findLast((item) => item.result)?.result}
        source="학습 추이"
      />
      <div className="cpSequence">
        {a.map((c) => (
          <button key={c.id} onClick={() => navigate("plan", G, c.week)}>
            <b>
              {c.week}
              {"주"}
            </b>
            <span>{c.title}</span>
            <strong>
              {c.result || (c.shown ? "기록 대기" : "미기록")}
              {" ›"}
            </strong>
          </button>
        ))}
      </div>
      <div className="cpLine">
        {Y ? (
          <button className="main" onClick={() => navigate("plan", G, Y.week)}>
            {Y.week}
            {"주 "}
            {skillNames[G]}
            {" 이어가기"}
          </button>
        ) : (
          <button className="soft" onClick={() => navigate("report", G)}>
            {"수행 기록 검토하기"}
          </button>
        )}
      </div>
      <details className="cpProof">
        <summary>{"전체 기능별 완료와 도움 기록"}</summary>
        {skillCodes.map((c) => {
          const V = M.filter((K) => K.code === c),
            H = V2(V);
          return (
            <button
              key={c}
              className="cpStat"
              onClick={(K) => {
                (h(c), K.currentTarget.closest("section").scrollIntoView());
              }}
            >
              <span>{Sw(c)}</span>
              <span>
                {"혼자 "}
                {H.solo}
                {"　도움 "}
                {H.total - H.solo}
                {"　/　배정 "}
                {V.length}
              </span>
            </button>
          );
        })}
      </details>
    </section>
  );
}
function PracticeSession({ d: session, set: update, active, go: navigate }) {
  var V;
  const G = React.useRef(null),
    [h, a] = React.useState(0),
    [b, e] = React.useState(false),
    i = active.items[0].id,
    n = (V = session.shown) == null ? void 0 : V[i],
    Y = active.items[h],
    x = () => {
      (G.current.close(), a(0), e(false));
    };
  function U() {
    const H = Yw();
    update(
      {
        shown: {
          ...session.shown,
          [i]: n || H,
        },
      },
      {
        kind: session.prepared ? "화면 제공" : "임시 계획 시연",
        key: i,
        at: H,
      },
    ) && G.current.showModal();
  }
  const l = () => {
      (a(h + 1), e(false), (G.current.scrollTop = 0));
    },
    c = Y && ["M4", "M2", "M5"].includes(Y.code) && !b;
  return (
    <div className="cpDeliver">
      <button className="main" onClick={U}>
        {session.prepared ? "어르신 화면으로 제공" : "어르신 화면 시연"}
      </button>
      <small>
        {n
          ? (session.prepared ? "제공" : "시연") +
            " 시작　" +
            new Date(n).toLocaleString("ko-KR")
          : session.prepared
            ? "먼저 진행자 안내에서 준비물을 확인하세요."
            : "저장한 초안으로 연습합니다."}
      </small>
      <button className="soft" onClick={() => navigate("log")}>
        {"학습 추이 보기"}
      </button>
      <dialog
        ref={G}
        className="cpShow"
        onCancel={x}
        aria-label="어르신 활동지"
      >
        <div className="cpInside">
          <div className="nrRow">
            <b>
              {active.week}
              {"주　"}
              {active.title}
            </b>
            <button className="soft" onClick={x}>
              {"그만하기"}
            </button>
          </div>
          {Y ? (
            <div key={Y.id + b} className="cpScene">
              <small>
                {h + 1}
                {" / 3"}
              </small>
              <h2>
                {c
                  ? Y.code === "M4"
                    ? "잠시 이 낱말을 기억해 주세요."
                    : Y.code === "M2"
                      ? "안내하는 낱말을 들어 보세요."
                      : Y.prompt
                  : Y.code === "M5"
                    ? "물건을 차례로 살펴보세요."
                    : Y.code === "A2"
                      ? "한 칸씩 짚어 보세요. " + Y.prompt
                      : Y.prompt}
              </h2>
              {c ? (
                Y.code === "M4" && (
                  <div className="cpStim">
                    {Y.answer.split("　/　").map((H) => (
                      <span key={H}>{H}</span>
                    ))}
                  </div>
                )
              ) : (
                <PracticeItem t={Y} set={update} d={session} />
              )}
              {!c && (
                <p>
                  <HandPalmIcon aria-hidden="true" /> 말하거나 손으로 짚어도
                  좋아요.
                </p>
              )}
              {c ? (
                <button className="main" onClick={() => e(true)}>
                  <CheckIcon aria-hidden="true" />
                  {"준비됐어요"}
                </button>
              ) : (
                <button className="main" onClick={l}>
                  {h === 2 ? "마치기" : "다음 활동"}
                </button>
              )}
            </div>
          ) : (
            <div className="cpScene">
              <h2>{"수고하셨어요."}</h2>
              <p>{"기기를 담당자에게 건네주세요."}</p>
              <button className="main" onClick={x}>
                {"담당자에게 돌아가기"}
              </button>
            </div>
          )}
        </div>
      </dialog>
    </div>
  );
}
function PracticeItem({ t: activity, set: update, d: session }) {
  var b;
  const M = Array.isArray(activity.view[0]),
    G = M
      ? activity.view
      : activity.code === "E1"
        ? [activity.view[1].split("　/　")]
        : activity.code === "O1"
          ? [activity.view[1].split(" / ")]
          : activity.code === "L2"
            ? activity.view.map((e) => e.split("　/　"))
            : [activity.view],
    h = ((b = session.taps) == null ? void 0 : b[activity.id]) || [];
  function a(e, i) {
    const n = h.includes(e) ? h.filter((Y) => Y !== e) : [...h, e];
    update(
      {
        taps: {
          ...session.taps,
          [activity.id]: n,
        },
      },
      {
        kind: "학습지 짚기",
        id: activity.id,
        cell: e,
        value: i,
        at: Yw(),
      },
    );
  }
  return (
    <React.Fragment>
      {["E1", "O1"].includes(activity.code) && <h3>{activity.view[0]}</h3>}
      {activity.code === "S4" && (
        <h3>{activity.setup.replace(" 이름 카드 준비", "")}</h3>
      )}
      <div className={M ? "cpTable" : "cpHands"}>
        {G.map((e, i) => (
          <div key={i}>
            {e.map((n, Y) => {
              const x = i + "-" + Y,
                U = h.indexOf(x);
              return (
                <button key={x} aria-pressed={U !== -1} onClick={() => a(x, n)}>
                  {n}
                  {U !== -1 && <sup>{U + 1}</sup>}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </React.Fragment>
  );
}
export { r2, ProgressReport, PracticeSession };
