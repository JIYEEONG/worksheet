import React, { useState } from "react";
import { useLearning, PracticeLink } from "./Learning.jsx";
import {
  areas,
  labels,
  demos,
  weeksFor,
  standardWeeks,
  checkPlan,
} from "./path.js";

import { Preview } from "./Preview.jsx";
import { buildReport } from "../planning.jsx";
import { guidance, guided } from "./recommend.js";
import {
  BookOpenIcon,
  CalendarBlankIcon,
  CardsIcon,
  CaretRightIcon,
  ChartBarIcon,
  CheckCircleIcon,
  ClipboardTextIcon,
  InfoIcon,
  NotePencilIcon,
  PlayIcon,
} from "../icons.jsx";
import { skillCodes } from "../allocation.jsx";

export function DemoPicker({ change }) {
  return (
    <section className="try-panel" id="try">
      <div>
        <h2>맞춤 학습 체험</h2>
        <ol className="demo-steps">
          <li>
            <ClipboardTextIcon aria-hidden="true" />
            결과 선택
          </li>
          <li>
            <CaretRightIcon aria-hidden="true" />
            <BookOpenIcon aria-hidden="true" />
            학습지<span className="step-verb">만들기</span>
          </li>
          <li>
            <CaretRightIcon aria-hidden="true" />
            <PlayIcon aria-hidden="true" weight="fill" />
            연습
          </li>
        </ol>
        <div>
          {Object.entries(demos).map(([k, name]) => (
            <button key={k} onClick={() => change(k)}>
              <b>{k}</b>
              {name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function NextAction({ item, compact = false, sticky = false }) {
  const { path, report } = useLearning();
  const target = item ?? path.next;
  const action = report.pending.length
    ? "지금 연습하기"
    : target.finished
      ? "다시 연습하기"
      : target.last?.status === "다음에 계속"
        ? "이어서 연습하기"
        : "지금 연습하기";
  return (
    <div className={sticky ? "next sticky" : "next"}>
      {!compact && (
        <span>
          {target.activity ? target.week + "주차 · " : "공통 예시 · "}
          {labels[target.code]}
          {guided[target.code] ? " · 진행자와 함께" : ""}
        </span>
      )}
      <PracticeLink {...target} primary action={action} />
    </div>
  );
}

function reason(o, r) {
  const a = r.responses[o.nums[0]],
    b = r.responses[o.nums[2]];
  if (o.code === "E1" && a === "우산 / 우비" && b === "모자 / 양산")
    return "두 가지 일을 준비할 때 첫날은 장바구니, 다음 날은 돗자리가 빠졌어요.";
  if (o.code === "L1" && a === "점양말" && b === "줄양말")
    return "두 번 모두 ‘이것 말고’라고 한 물건을 골랐어요.";
  if (o.code === "M4" && a === "단추 / 바늘" && b === "양초 / 호루라기")
    return "두 번 모두 처음 본 두 그림 중 하나를 다른 그림과 헷갈렸어요.";
  return "서로 다른 두 날에 이 활동이 어려웠어요. " + guidance[o.code];
}

export function Recommendation({ navigate, next, demo }) {
  const { path, report: r } = useLearning();
  const pending = r.pending.length > 0;
  const focus = path.items.filter((i) => i.need);
  const first = focus[0] ?? path.items[0];
  const weeks = weeksFor(r.sheets, first.code);
  const additional = [...new Set(focus.map((i) => i.code))].slice(1);
  const active = path.next;
  const hasStarted =
    path.completed > 0 ||
    active.last ||
    active.activity !== path.items[0].activity;
  return (
    <section className={pending ? "recommend pending" : "recommend"}>
      <div>
        <b className="kicker">
          {pending
            ? "검사 결과와 추천 학습"
            : focus.length
              ? "먼저 연습할 부분"
              : "지금처럼 꾸준히 해요"}
        </b>
        <h1>
          {pending
            ? r.done.length
              ? "조금 더 확인이 필요해요"
              : "검사 전 활동 예시"
            : focus.length
              ? labels[first.code]
              : "여섯 가지를 고르게 연습해요"}
        </h1>
        <p>
          {pending
            ? next
              ? "이틀간 검사한 뒤 담당자가 확인해요. 지금은 공통 연습을 할 수 있어요."
              : "담당자가 응답과 난이도를 확인한 뒤 학습지를 만들 수 있어요."
            : focus.length
              ? reason(r.lookup[first.code], r)
              : "두 날 모두 필수 활동을 혼자 해냈어요. 매주 두 가지 영역을 연습해요."}
        </p>
        {!pending && (
          <div className="dose">
            <b>
              <CalendarBlankIcon aria-hidden="true" />
              12주 동안 {weeks.length}회
            </b>
            {!focus.length && labels[first.code]}
            <span className="week-numbers">{weeks.join(" · ")}주차</span>
          </div>
        )}
        {!pending && additional.length > 0 && (
          <p className="extra">
            함께 연습　
            {additional
              .slice(0, 2)
              .map((c) => labels[c] + " " + weeksFor(r.sheets, c).length + "회")
              .join(", ")}
            {additional.length > 2
              ? " 외 " + (additional.length - 2) + "가지"
              : ""}
          </p>
        )}
        {pending && next && !demo && (
          <button className="soft" onClick={() => navigate("home")}>
            {r.done.length ? "검사 이어가기" : "검사하러 가기"}
          </button>
        )}
        {pending && !next && (
          <button
            className="soft"
            onClick={() => {
              const d = document.querySelector("#review");
              d.open = true;
              d.scrollIntoView();
            }}
          >
            담당자 확인하기
          </button>
        )}
      </div>

      {!pending && (
        <div className="calendar">
          <b>추천 연습 주차</b>
          <div>
            {Array.from({ length: 12 }, (_, i) => (
              <button
                key={i}
                disabled={!weeks.includes(i + 1)}
                onClick={() => navigate("plan", first.code, i + 1)}
                aria-label={i + 1 + "주차 " + labels[first.code]}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="start-area">
        <span>
          {pending
            ? "공통 연습"
            : path.completed === 72
              ? "모든 활동을 마쳤어요"
              : hasStarted
                ? "이어서 할 연습"
                : "오늘의 첫 연습"}
        </span>
        <NextAction sticky />
      </div>
    </section>
  );
}

export function Generator({ session, save, navigate, plan = false, week = 1 }) {
  const { report: r, path } = useLearning();
  const [preview, show] = useState(null);
  const [error, fail] = useState(false);
  const [expanded, expand] = useState(false);
  const ready = !!session.snapshot && !r.pending.length;
  const code = (path.items.find((i) => i.need) ?? path.items[0]).code;
  const typical = standardWeeks(code),
    personal = weeksFor(r.sheets, code);
  function create() {
    const built = buildReport({ ...session, snapshot: null });
    if (!checkPlan(built)) {
      fail(true);
      return;
    }
    const at = new Date().toISOString();
    if (
      save(
        {
          prepared: true,
          snapshot: {
            version: 10,
            kind: "맞춤 학습지",
            sheets: built.sheets,
            area: built.area,
            at,
          },
        },
        { kind: "맞춤 학습지 자동 구성", at },
      )
    )
      expand(true);
  }
  return (
    <section className={"generator " + (ready ? "ready" : "")}>
      <div className="generate-line">
        <div className="paper-icon">
          {ready ? <CheckCircleIcon /> : <BookOpenIcon />}
        </div>
        <div aria-live="polite">
          <h2>
            {ready
              ? "맞춤 학습지 완성"
              : r.pending.length
                ? "학습지 자동 구성 예시"
                : "검사 결과로 만든 학습 계획"}
          </h2>
          {r.pending.length > 0 && <p>검사와 담당자 확인 후 만들 수 있어요.</p>}
          <ul className="sheet-totals">
            <li>
              <CalendarBlankIcon aria-hidden="true" />
              12주 · 주 2장
            </li>
            <li>
              <CardsIcon aria-hidden="true" />총 24장
            </li>
            <li>
              <NotePencilIcon aria-hidden="true" />
              활동 72개
            </li>
          </ul>
        </div>
        <div className="gen-buttons">
          {ready || r.pending.length ? (
            <button className="soft" onClick={() => show((week - 1) * 2)}>
              <BookOpenIcon aria-hidden="true" />
              {ready ? "학습지 미리보기" : "예시 미리보기"}
            </button>
          ) : (
            <button className="main build" onClick={create}>
              <NotePencilIcon aria-hidden="true" />
              학습지 자동 만들기
            </button>
          )}
          {!plan && (
            <button className="outline" onClick={() => navigate("plan")}>
              <CalendarBlankIcon aria-hidden="true" />
              12주 계획 보기
            </button>
          )}
        </div>
      </div>
      {error && (
        <p role="alert">
          활동 수나 난이도를 확인할 수 없어요. 담당자와 검사 결과를 확인해
          주세요.
        </p>
      )}
      {ready && (
        <details open={expanded} onToggle={(e) => expand(e.currentTarget.open)}>
          <summary>검사 결과 반영 내역</summary>
          <ol className="steps">
            <li>
              <b>
                <ClipboardTextIcon aria-hidden="true" /> 검사 결과
              </b>
              이틀간 필수 활동 {skillCodes.length}가지
              <br />
              응답과 난이도 확인
            </li>
            <li>
              <b>
                <CalendarBlankIcon aria-hidden="true" /> {labels[code]}
              </b>
              일반 구성　{typical[0]}주차부터 {typical.length}회<br />내
              학습지　{personal[0]}주차부터 {personal.length}회
            </li>
            <li>
              <b>
                <BookOpenIcon aria-hidden="true" /> 매주 활동 6개
              </b>
              2개 영역 × 활동 3개씩
            </li>
          </ol>
          <PracticeLink
            {...path.next}
            action={
              path.completed === 72
                ? "다시 연습하기"
                : path.completed || path.next.last
                  ? "이어서 연습하기"
                  : "첫 번째 연습 시작하기"
            }
          />
        </details>
      )}
      {preview !== null && <Preview start={preview} close={() => show(null)} />}
    </section>
  );
}

export function Distribution({ navigate }) {
  const { report: r, path } = useLearning();
  const [chosen, pick] = useState(r.sheets[0].area);
  const cells = path.items.filter((i) => i.code[0] === chosen);
  const pending = !!r.pending.length;
  return (
    <section className="distribution panel">
      <h2>
        <ChartBarIcon aria-hidden="true" /> 12주 영역별 학습량
        {pending ? " · 예시" : ""}
      </h2>
      <div className="dist-body">
        <div className="volumes">
          <h3>
            <CardsIcon aria-hidden="true" /> 학습지 수
          </h3>
          {r.area.map(({ a, units }) => (
            <button
              key={a}
              aria-pressed={chosen === a}
              aria-controls="area-schedule"
              onClick={() => pick(a)}
            >
              <span>{areas[a]}</span>
              <i>
                <i
                  style={{
                    width:
                      (100 * units) / Math.max(...r.area.map((x) => x.units)) +
                      "%",
                  }}
                />
              </i>
              <b>{units}장</b>
              <CaretRightIcon aria-hidden="true" />
            </button>
          ))}
        </div>
        <div className="skill-dose" id="area-schedule">
          <h3>
            <CalendarBlankIcon aria-hidden="true" /> {areas[chosen]} · 활동{" "}
            {cells.length}개
          </h3>
          {[...new Set(cells.map((i) => i.code))].map((code) => {
            const w = weeksFor(r.sheets, code);
            const item =
              cells.find((i) => i.code === code && !i.finished) ??
              cells.find((i) => i.code === code);
            return (
              <div key={code}>
                <div>
                  <b>
                    {!pending && item.need ? "우선 연습 · " : ""}
                    {labels[code]}　{w.length}회
                  </b>
                  <div>
                    {w.map((n) => (
                      <button
                        key={n}
                        aria-label={n + "주차 " + labels[code] + " 보기"}
                        onClick={() => navigate("plan", code, n)}
                      >
                        {n}주
                      </button>
                    ))}
                  </div>
                </div>
                <PracticeLink {...item} action="연습하기" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Roadmap({ navigate, choose, selected }) {
  const { path, report } = useLearning();
  const [preview, show] = useState(null);
  return (
    <section className="roadmap" id="roadmap">
      <h2>
        <CalendarBlankIcon aria-hidden="true" /> 주차별 연습 계획
        {report.pending.length ? " · 예시" : ""}
      </h2>
      <div className="week-grid">
        {Array.from({ length: 12 }, (_, j) => {
          const week = j + 1,
            items = path.items.filter((i) => i.week === week),
            count = items.filter((i) => i.finished).length;
          const target = items.includes(path.next)
            ? path.next
            : (items.find((i) => !i.finished && !i.last) ??
              items.find((i) => !i.finished) ??
              items[0]);
          return (
            <article key={week} className={week === selected ? "chosen" : ""}>
              <button
                className="choose-week"
                aria-label={
                  week +
                  "주차 활동 6개 보기 · 화면 연습 " +
                  count +
                  "개 완료 · " +
                  report.sheets
                    .slice(j * 2, j * 2 + 2)
                    .map((s) => areas[s.area])
                    .join(", ")
                }
                aria-pressed={week === selected}
                onClick={() =>
                  choose ? choose(week) : navigate("plan", items[0].code, week)
                }
              >
                <span>
                  {week}주차
                  <small>
                    {count === 6 && (
                      <CheckCircleIcon aria-hidden="true" weight="fill" />
                    )}
                    {count === 6
                      ? "완료"
                      : count || items.some((i) => i.last)
                        ? "연습 중"
                        : report.pending.length
                          ? "예시"
                          : "시작 전"}
                    {" · "}
                    {count}/6
                  </small>
                  <CaretRightIcon aria-hidden="true" />
                </span>
                {report.sheets.slice(j * 2, j * 2 + 2).map((s) => (
                  <span key={s.slot}>
                    <b>{areas[s.area]}</b>
                    <small>{s.title}</small>
                  </span>
                ))}
              </button>
              <div>
                <PracticeLink
                  {...target}
                  action={count === 6 ? "다시 연습" : "연습하기"}
                />
                <button
                  aria-label={week + "주차 학습지 미리보기"}
                  onClick={() => show(j * 2)}
                >
                  <BookOpenIcon aria-hidden="true" />
                  미리보기
                </button>
              </div>
            </article>
          );
        })}
      </div>
      {preview !== null && <Preview start={preview} close={() => show(null)} />}
    </section>
  );
}

export function Progress({ navigate }) {
  const { path, report, records } = useLearning();
  if (report.pending.length)
    return records.length ? null : (
      <section className="panel">
        <h2>아직 연습 기록이 없어요</h2>
        <p>검사 결과를 보거나 공통 활동을 먼저 연습해 보세요.</p>
        <button className="soft" onClick={() => navigate("report")}>
          추천 학습 보기
        </button>
      </section>
    );
  return (
    <section className="panel completion">
      <div>
        <h2>화면 연습 완료　{path.completed} / 72개</h2>
        <progress aria-label="전체 화면 연습" max="72" value={path.completed} />
        <div className="completed-areas">
          {report.area.map(({ a }) => {
            const items = path.items.filter((i) => i.code[0] === a);
            return (
              <span key={a}>
                {areas[a]}{" "}
                <b>
                  {items.filter((i) => i.finished).length} / {items.length}
                </b>
              </span>
            );
          })}
        </div>
        <details className="count-note">
          <summary>
            <InfoIcon aria-hidden="true" /> 완료 기준
          </summary>
          <p>도움을 받아 끝낸 활동도 포함해요. 같은 활동은 한 번만 세요.</p>
        </details>
      </div>
      <button className="soft" onClick={() => navigate("plan")}>
        나의 12주 학습
      </button>
    </section>
  );
}
