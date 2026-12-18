import React from "react";
import { NextAction, DemoPicker } from "./learning/Dashboard.jsx";
import { useLearning } from "./learning/Learning.jsx";

import { domainCodes, localDate } from "./allocation.jsx";
import { questionsByNumber, domainNames } from "./assessment.jsx";
import {
  ArrowCounterClockwiseIcon,
  ArrowRightIcon,
  BellIcon,
  BookOpenIcon,
  CaretRightIcon,
  ChartBarIcon,
  CheckCircleIcon,
  CirclesThreeIcon,
  ClipboardTextIcon,
  LockSimpleIcon,
  PathIcon,
  PauseIcon,
} from "./icons.jsx";
import { logo } from "./pictures.jsx";
import { Illustration } from "./Illustrations.jsx";
import { padNumber, timeOfDay } from "./session.jsx";
import {
  ProgressRing,
  playTone,
  Modal,
  ProgressBar,
  dayLabel,
} from "./controls.jsx";
function Header({ page, go: navigate, example }) {
  return (
    <header className="nrTop">
      <div>
        <button onClick={() => navigate("home")}>
          <img src={logo} alt="" />
          {"놀이마당"}
        </button>
        <nav>
          {[
            ["home", "인지활동 검사", CirclesThreeIcon, "검사"],
            ["report", "검사 결과와 추천 학습", ChartBarIcon, "결과·추천"],
            ["plan", "나의 12주 학습", PathIcon, "12주 학습"],
            ["log", "나의 학습 기록", ClipboardTextIcon, "기록"],
          ].map(([M, G, NavIcon, short]) => (
            <button
              key={M}
              aria-current={page === M ? "page" : void 0}
              onClick={() => navigate(M)}
            >
              <NavIcon aria-hidden="true" />
              <span className="full-name">{G}</span>
              <span className="compact-name">{short}</span>
            </button>
          ))}
        </nav>
        {page !== "plan" && page !== "report" && <NextAction compact />}
        <button onClick={example}>맞춤 학습 체험</button>
      </div>
    </header>
  );
}
const countAnswers = (C, I) => C.q.filter((w) => I.rows[w]).length;
function Home({
  d: session,
  set: update,
  go: navigate,
  ask,
  blocks,
  next,
  reset,
  forget,
  example,
}) {
  const { report } = useLearning();
  const i = Object.keys(session.rows).length,
    n = session.all ? 108 : 76,
    Y = blocks.filter((U) => countAnswers(U, session) === U.q.length).length,
    x = next || blocks.at(-1);
  return (
    <React.Fragment>
      {!report.pending.length && (
        <section className="panel completion">
          <div>
            <h2>오늘의 추천 연습</h2>
            <button className="soft" onClick={() => navigate("report")}>
              검사 결과와 추천 학습 보기
            </button>
          </div>
          <NextAction />
        </section>
      )}
      <div className="nrTitle">
        <div>
          <small>{"케어포 놀이마당　 /　개별 체험"}</small>
          <h1>{"생활 속 인지활동 검사"}</h1>
        </div>
        <div className="nrSeg">
          {[false, true].map((U, l) => (
            <button
              key={l}
              aria-pressed={U === session.all}
              disabled={!!session.started && U !== session.all}
              onClick={() =>
                update({
                  all: U,
                })
              }
            >
              {l ? "전체 108문항" : "필수 76문항"}
            </button>
          ))}
        </div>
      </div>
      {Object.values(session.contexts).some((U) => U.sim) && (
        <div className="nrWarn">
          {"다른 날의 활동을 미리 보는 중입니다. "}
          <button onClick={forget}>{"미리보기 기록만 지우기"}</button>
        </div>
      )}
      <div className="nrHero">
        <div>
          <strong>
            {next
              ? dayLabel(x) + "　/　" + (x.g + 1) + "회차"
              : "모든 회차를 마쳤습니다"}
          </strong>
          <h2>{next ? x.name : "기록을 함께 확인해요"}</h2>
          <p>
            {next ? (
              <span className="exam-facts">
                <span>
                  <CheckCircleIcon aria-hidden="true" />{" "}
                  {countAnswers(x, session)} / {x.q.length}문항 완료
                </span>
                <span>
                  <PauseIcon aria-hidden="true" weight="fill" /> 중간에 쉬어도
                  돼요
                </span>
              </span>
            ) : (
              "응답과 다음 활동을 확인하세요."
            )}
          </p>
          <button
            className="main"
            onClick={() => (next ? ask() : navigate("report"))}
          >
            {next
              ? session.started
                ? "검사 이어가기"
                : "검사 시작"
              : "결과 확인"}
            <ArrowRightIcon />
          </button>
        </div>
        <div className="nrStill" aria-hidden="true">
          {(x.g === 0
            ? x.day === 1
              ? ["장바구니", "우산", "사과"]
              : ["모자", "양산", "돗자리"]
            : x.g === 1
              ? ["컵", "별", "세모"]
              : x.g === 2
                ? ["사과", "꽃", "봉투"]
                : ["우유", "사과", "양파"]
          ).map((U) => (
            <span key={U}>
              <Illustration n={U} />
            </span>
          ))}
        </div>
      </div>
      <DemoPicker change={example} />
      <div className="cpShort">
        <button className="soft" onClick={() => navigate("legacy")}>
          {"기존 사례 보기 "}
          <PathIcon />
        </button>
        <button className="soft" onClick={() => navigate("report")}>
          {"검사 결과 "}
          {i}
          {"건 "}
          <CaretRightIcon />
        </button>
        <button className="soft" onClick={() => navigate("plan")}>
          {i ? "12주 계획과 학습지" : "학습지 예시"} <BookOpenIcon />
        </button>
        {session.snapshot && (
          <button className="soft" onClick={() => navigate("log")}>
            {"학습 추이 보기 "}
            <ChartBarIcon />
          </button>
        )}
      </div>
      <div className="nrHomeGrid">
        <section className="nrBox">
          <div className="nrRow">
            <h2>{"회차별 활동"}</h2>
            <span className="nrPill">
              {Y}
              {" / "}
              {blocks.length}
              {"회"}
            </span>
          </div>
          {[1, 2].map((U) => (
            <div key={U} className="nrVisits">
              <h3>
                {U === 1 ? "첫날" : "다른 날"}
                <small>
                  {U === 1 ? "첫 번째 생활 장면" : "새로운 소재로 한 번 더"}
                </small>
              </h3>
              {blocks
                .filter((l) => l.day === U)
                .map((l) => {
                  const c = countAnswers(l, session),
                    V = c === l.q.length;
                  return (
                    <button
                      key={l.key}
                      className={"nrSession " + (next === l ? "live" : "")}
                      disabled={!V && next !== l}
                      onClick={() => (V ? navigate("log") : ask())}
                    >
                      <b>
                        {V ? (
                          <CheckCircleIcon weight="fill" />
                        ) : (
                          padNumber(l.g + 1)
                        )}
                      </b>
                      <span>{l.name}</span>
                      <small>
                        {c}
                        {" / "}
                        {l.q.length}
                      </small>
                      {V || next === l ? (
                        <CaretRightIcon />
                      ) : (
                        <LockSimpleIcon />
                      )}
                    </button>
                  );
                })}
            </div>
          ))}
        </section>
        <aside>
          <section className="nrBox">
            <div className="nrRow">
              <h2>{"전체 진행"}</h2>
              <small>{"6개 인지 영역"}</small>
            </div>
            <div className="nrDonut">
              <ProgressRing num={i} max={n} />
              <div>
                <b>
                  {Math.floor((i / n) * 100)}
                  {"% 진행"}
                </b>
                <p>
                  {"세부 기능 "}
                  {session.all ? 27 : 19}
                  {"개"}
                </p>
                <small>{"연습은 집계에서 제외"}</small>
              </div>
            </div>
            {domainNames.map((U, l) => {
              const c = blocks
                  .flatMap((H) => H.q)
                  .filter(
                    (H) => questionsByNumber[H].code[0] === domainCodes[l],
                  ),
                V = c.filter((H) => session.rows[H]).length;
              return (
                <div key={U} className="nrBar">
                  <span>{U}</span>
                  <ProgressBar n={V} max={c.length} />
                  <small>
                    {V}
                    {" / "}
                    {c.length}
                  </small>
                </div>
              );
            })}
          </section>
          <section className="nrBox nrGuide">
            <h3>{"검사 전에"}</h3>
            <p>
              {
                "생활 장면을 여러 회차로 나눠 진행합니다. 답과 활동 과정은 이 브라우저에만 저장됩니다."
              }
            </p>
            <p>
              {
                "어르신이 말로 답하면 안내자가 나중에 확인합니다. 음성과 영상은 녹화하지 않습니다."
              }
            </p>
            <button onClick={reset}>
              <ArrowCounterClockwiseIcon />
              {"처음부터 다시 설정"}
            </button>
          </section>
        </aside>
      </div>
    </React.Fragment>
  );
}
function Setup({ d: session, block, begin, close }) {
  const G = session.contexts[block.key],
    h = block.day === 2,
    a =
      h &&
      Object.entries(session.contexts).some(
        ([H, K]) => H.startsWith("1-") && K.date >= localDate(),
      ),
    [b, e] = React.useState({
      time: timeOfDay(),
      place: "",
      who: "",
      bell: false,
      regions: false,
      ...G,
    }),
    [i, n] = React.useState(false),
    [Y, x] = React.useState(false),
    [U, l] = React.useState(false),
    c = block.g >= 2,
    V = (H, K) =>
      e((W) => ({
        ...W,
        [H]: K,
      }));
  return (
    <Modal title={dayLabel(block) + "　/　" + block.name} close={close}>
      <p>
        {
          "담당자가 진행 환경을 확인한 뒤 기기를 건네주세요. 중간에 멈추거나 건너뛸 수 있습니다."
        }
      </p>
      {a && (
        <div className="nrWarn">
          <b>{"같은 날 미리보기"}</b>
          <p>
            {
              "첫날 기록과 날짜가 같습니다. 지금 진행하면 해당 기능의 필요도는 미정으로 남습니다. 실제 비교는 다른 날에 시작하세요."
            }
          </p>
        </div>
      )}
      {block.g === 1 && (
        <React.Fragment>
          <label>
            {"지금의 시간대"}
            <select value={b.time} onChange={(H) => V("time", H.target.value)}>
              {["아침", "낮", "저녁", "다른 때", "확인 불가"].map((H) => (
                <option key={H}>{H}</option>
              ))}
            </select>
          </label>
          <label>
            {"지금 계신 곳"}
            <select
              value={b.place}
              onChange={(H) => V("place", H.target.value)}
            >
              <option value="">{"장소 미확인"}</option>
              {["집", "이용 센터", "병원", "다른 곳"].map((H) => (
                <option key={H}>{H}</option>
              ))}
            </select>
          </label>
        </React.Fragment>
      )}
      {block.g === 3 && (
        <label>
          {"함께하는 분"}
          <select value={b.who} onChange={(H) => V("who", H.target.value)}>
            <option value="">{"확인 불가 또는 혼자"}</option>
            {["가족", "돌봄 선생님", "다른 분"].map((H) => (
              <option key={H}>{H}</option>
            ))}
          </select>
        </label>
      )}
      {c && (
        <React.Fragment>
          <button
            className="soft"
            onClick={() => {
              const H = playTone();
              (x(H), l(!H));
            }}
          >
            <BellIcon />
            {"종소리 들어보기"}
          </button>
          {U && <p>{"소리가 지원되지 않습니다."}</p>}
          <label className="nrCheck">
            <input
              type="checkbox"
              disabled={!Y}
              checked={!!b.bell && Y}
              onChange={(H) => V("bell", H.target.checked)}
            />
            {"종소리가 들립니다"}
          </label>
          <small>{"소리 전달이 확인되지 않은 문항은 판단을 보류합니다."}</small>
        </React.Fragment>
      )}
      <label className="nrCheck">
        <input
          type="checkbox"
          checked={b.regions}
          onChange={(H) => V("regions", H.target.checked)}
        />
        {"이번 회차에 보기 위치별 터치 수 집계 (선택)"}
      </label>
      <label className="nrCheck">
        <input
          type="checkbox"
          checked={i}
          onChange={(H) => n(H.target.checked)}
        />
        {"참여 의사와 이 기기의 응답 저장을 확인했습니다."}
      </label>
      <footer>
        <button className="soft" onClick={close}>
          {"돌아가기"}
        </button>
        <button
          className="main"
          disabled={!i}
          onClick={() => {
            (playTone(false),
              begin({
                ...b,
                bell: b.bell && Y,
                date: localDate(),
                sim: a,
              }));
          }}
        >
          {session.started ? (a ? "미리보기 시작" : "활동 시작") : "연습 시작"}
          <ArrowRightIcon />
        </button>
      </footer>
    </Modal>
  );
}
export { Header, countAnswers, Home, Setup };
