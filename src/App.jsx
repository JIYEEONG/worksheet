import { LearningProvider } from "./learning/Learning.jsx";
import React from "react";

import { sampleSession } from "./fixtures.jsx";
import { buildSessions } from "./assessment.jsx";
import { buildReport } from "./planning.jsx";
import { ArrowLeftIcon, CheckCircleIcon } from "./icons.jsx";
import { LegacyCases } from "./LegacyCases.jsx";
import { Worksheets } from "./Worksheets.jsx";
import { storageKey, newSession, loadSession, timestamp } from "./session.jsx";
import { stopSpeech, Modal } from "./controls.jsx";
import { Header, Home, Setup } from "./Home.jsx";
import { startQuestion, Test } from "./Test.jsx";
import { Results } from "./Results.jsx";
import { Journal } from "./Journal.jsx";
function createDemo() {
  const session = {
      ...newSession(),
      ...sampleSession,
      prepared: true,
      approved: true,
      practiced: true,
      journal: {},
      shown: {},
    },
    { sheets, area } = buildReport(session);
  session.snapshot = {
    version: 10,
    kind: "가상 계획",
    at: "2026-09-15T00:00:00Z",
    sheets,
    area,
  };
  for (const M of sheets)
    ((session.shown[M.items[0].id] = new Date(
      Date.parse("2026-09-16T01:00:00Z") +
        ((M.week - 1) * 7 + 2 * (M.slot - 1)) * 864e5,
    ).toISOString()),
      M.items.forEach(
        (G, h) =>
          (session.journal[G.id] =
            G.code === "E1"
              ? M.week <= 6
                ? "도움 후 완료"
                : "혼자 완료"
              : h === 2 && M.week % 4 === 0
                ? "다음에 계속"
                : (M.week + h) % 4 === 1
                  ? "도움 후 완료"
                  : "혼자 완료"),
      ));
  return session;
}
// Upgrade unused drafts only. Moving an ongoing plan would relabel journal entries.
function restoreSession() {
  const session = loadSession();
  if (
    !session.snapshot ||
    Object.values(session.journal ?? {}).some(Boolean) ||
    Object.keys(session.shown ?? {}).length ||
    Object.keys(session.taps ?? {}).length
  )
    return session;
  const { sheets } = buildReport({ ...session, snapshot: null });
  return { ...session, snapshot: { ...session.snapshot, sheets } };
}
function App() {
  const [demo, setDemo] = React.useState(false);
  return (
    <Workspace
      key={String(demo)}
      demo={demo}
      change={(w) => {
        (setDemo(w), window.scrollTo(0, 0));
      }}
    />
  );
}
function Workspace({ demo, change: changeDemo }) {
  const [session, setSession] = React.useState(
      demo ? createDemo : restoreSession,
    ),
    [page, setPage] = React.useState(demo ? "report" : "home"),
    [dialog, setDialog] = React.useState(""),
    [error, setError] = React.useState(""),
    [lastBlock, setLastBlock] = React.useState(null),
    [week, setWeek] = React.useState(null),
    latest = React.useRef(session),
    [skill, setSkill] = React.useState(demo ? "E1" : ""),
    blocks = buildSessions(session.all),
    nextBlock = blocks.find((L) => L.q.some((u) => !session.rows[u]));
  function save(L, u) {
    const $ = latest.current;
    ((L.rows && L.rows !== $.rows) || L.confirm || L.levels || L.verdict) &&
      ($.snapshot &&
        (Object.values($.journal || {}).some(Boolean) ||
          Object.keys($.shown || {}).length) &&
        (L.history = [
          ...($.history || []),
          {
            at: timestamp(),
            shown: $.shown,
            taps: $.taps,
            items: $.snapshot.sheets.flatMap((GA) =>
              GA.items
                .filter((f) => {
                  var P, DA;
                  return (
                    ((P = $.journal) == null ? void 0 : P[f.id]) ||
                    ((DA = $.shown) == null ? void 0 : DA[GA.items[0].id])
                  );
                })
                .map((f) => {
                  var P;
                  return {
                    week: GA.week,
                    title: GA.title,
                    ...f,
                    result:
                      ((P = $.journal) == null ? void 0 : P[f.id]) ||
                      "학습 기록 대기",
                  };
                }),
            ),
          },
        ]),
      Object.assign(L, {
        snapshot: null,
        journal: {},
        shown: {},
        taps: {},
        approved: false,
        prepared: false,
      }));
    const CA = {
      ...$,
      ...L,
      revision: $.revision + 1,
      events: u
        ? [
            ...$.events,
            {
              ...u,
              seq: $.events.length + 1,
            },
          ]
        : L.events || $.events,
    };
    try {
      if (!demo && loadSession().revision !== $.revision)
        throw Error("conflict");
      demo || localStorage.setItem(storageKey, JSON.stringify(CA));
    } catch (GA) {
      return (
        setError(
          GA.message === "conflict"
            ? "다른 창에서 진행 상태가 변경됐어요. 새로고침해 주세요."
            : "저장할 수 없습니다. 이 파일을 내려받아 저장을 허용하는 브라우저에서 열어 주세요.",
        ),
        false
      );
    }
    return ((latest.current = CA), setSession(CA), true);
  }
  function navigate(L, u = "", $ = null) {
    if (demo && L === "home") {
      changeDemo(false);
      return;
    }
    (setWeek($),
      setSkill(u),
      stopSpeech(),
      setDialog(""),
      setPage(L),
      window.scrollTo(0, 0));
  }
  function begin(L) {
    save(
      {
        contexts: {
          ...session.contexts,
          [nextBlock.key]: L,
        },
        started: session.started || timestamp(),
        progress:
          session.progress ||
          startQuestion(
            session.practiced ? nextBlock.q.find((u) => !session.rows[u]) : 0,
          ),
      },
      {
        kind: session.progress ? "이어서 시작" : "회차 시작",
        at: timestamp(),
        block: nextBlock.key,
      },
    ) && navigate("task");
  }
  return page === "legacy" ? (
    <React.Fragment>
      <button className="nrReturn" onClick={() => navigate("home")}>
        <ArrowLeftIcon />
        {"전체 검사로 돌아가기"}
      </button>
      <LegacyCases />
    </React.Fragment>
  ) : (
    <div className="nr">
      {page === "task" && nextBlock && session.progress ? (
        <Test
          d={session}
          block={nextBlock}
          save={save}
          leave={() => navigate("end")}
          finishBlock={() => {
            (setLastBlock(nextBlock), navigate("break"));
          }}
        />
      ) : page === "break" || page === "end" ? (
        <div className="nrRest">
          <div className="nrBox">
            <CheckCircleIcon weight="duotone" />
            <h1>
              {page === "end"
                ? "여기까지 저장했어요"
                : nextBlock
                  ? "한 회차를 마쳤어요"
                  : "모든 활동을 마쳤어요"}
            </h1>
            <p>{"잠시 쉬세요. 기기를 담당자에게 건네주세요."}</p>
            <button
              className="main"
              onClick={() =>
                navigate(Object.keys(session.rows).length ? "report" : "home")
              }
            >
              {"담당자 확인 (체험)"}
            </button>
          </div>
        </div>
      ) : (
        <React.Fragment>
          <Header page={page} go={navigate} legacy={() => navigate("legacy")} />
          <LearningProvider session={session} save={save}>
            <main className="nrMain">
              {demo && (
                <section className="cpDemo">
                  <div>
                    <b>{"가상 사례　/　준비물 고르기"}</b>
                    <small>{"이 사례의 변경은 종료하면 사라집니다."}</small>
                  </div>
                  <button
                    className="soft"
                    onClick={() => navigate("report", "E1")}
                  >
                    {"검사 근거"}
                  </button>
                  <button
                    className="soft"
                    onClick={() => navigate("plan", "E1")}
                  >
                    {"맞춤 학습지"}
                  </button>
                  <button className="soft" onClick={() => navigate("log")}>
                    {"학습 추이"}
                  </button>
                  <button className="soft" onClick={() => changeDemo(false)}>
                    {"사례 종료"}
                  </button>
                </section>
              )}
              {page === "home" ? (
                <Home
                  d={session}
                  example={() => changeDemo(true)}
                  set={save}
                  go={navigate}
                  blocks={blocks}
                  next={nextBlock}
                  reset={() => setDialog("reset")}
                  forget={() => setDialog("forget")}
                  ask={() => setDialog("setup")}
                />
              ) : page === "report" ? (
                <Results
                  d={session}
                  set={save}
                  blocks={blocks}
                  go={navigate}
                  link={skill}
                  next={nextBlock}
                />
              ) : page === "plan" ? (
                <Worksheets
                  d={session}
                  set={save}
                  go={navigate}
                  link={skill}
                  weekLink={week}
                />
              ) : (
                <Journal d={session} blocks={blocks} go={navigate} />
              )}
              <footer>
                {"학습 지원용 체험판　 /　개인 정보는 입력하지 마세요."}
              </footer>
            </main>
          </LearningProvider>
        </React.Fragment>
      )}
      {dialog === "setup" && nextBlock && (
        <Setup
          d={session}
          block={nextBlock}
          begin={begin}
          close={() => setDialog("")}
        />
      )}
      {dialog === "forget" && (
        <Modal title="미리보기 기록만 지울까요?" close={() => setDialog("")}>
          <p>
            {
              "첫날과 동일한 날짜에 미리 본 회차의 응답을 지웁니다. 첫날에 수행한 기록은 유지됩니다."
            }
          </p>
          <footer>
            <button className="soft" onClick={() => setDialog("")}>
              {"취소"}
            </button>
            <button
              className="main"
              onClick={() => {
                const L = blocks.filter((P) => {
                    var DA;
                    return (DA = session.contexts[P.key]) == null
                      ? void 0
                      : DA.sim;
                  }),
                  u = L.flatMap((P) => P.q),
                  $ = {
                    ...session.rows,
                  },
                  CA = {
                    ...session.contexts,
                  },
                  GA = {
                    ...session.verdict,
                  },
                  f = {
                    ...session.heat,
                  };
                for (const P of u) (delete $[P], delete GA[P], delete f[P]);
                for (const P of L) delete CA[P.key];
                save({
                  contexts: CA,
                  rows: $,
                  verdict: GA,
                  heat: f,
                  levels: {},
                  confirm: {},
                  prepared: false,
                  approved: false,
                  progress: null,
                  events: session.events.filter(
                    (P) =>
                      !u.includes(P.n) && !L.some((DA) => P.block === DA.key),
                  ),
                }) && setDialog("");
              }}
            >
              {"미리보기 지우기"}
            </button>
          </footer>
        </Modal>
      )}
      {dialog === "reset" && (
        <Modal title="검사 기록을 지울까요?" close={() => setDialog("")}>
          <p>
            {
              "현재 전체 검사와 이 검사에 연결한 학습 계획을 지웁니다. 기존 사례 기록은 유지됩니다."
            }
          </p>
          <footer>
            <button className="soft" onClick={() => setDialog("")}>
              {"취소"}
            </button>
            <button
              className="main"
              onClick={() => {
                try {
                  (localStorage.removeItem(storageKey),
                    (latest.current = newSession()),
                    setSession(latest.current),
                    navigate("home"));
                } catch {
                  setError("저장소 접근을 확인하세요.");
                }
              }}
            >
              {"기록 초기화"}
            </button>
          </footer>
        </Modal>
      )}
      {error && (
        <Modal title="저장을 완료하지 못했어요" close={() => setError("")}>
          <p>{error}</p>
          <button className="main" onClick={() => setError("")}>
            {"확인"}
          </button>
        </Modal>
      )}
    </div>
  );
}
export { App };
