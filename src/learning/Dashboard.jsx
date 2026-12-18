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
import { BookOpenIcon, ArrowRightIcon, CheckCircleIcon } from "../icons.jsx";
import { skillCodes } from "../allocation.jsx";

export function DemoPicker({ change }) {
  return (
    <section className="try-panel" id="try">
      <div>
        <h2>맞춤 학습 체험</h2>
        <p>검사 결과를 선택해 학습지를 만들고 연습해 보세요.</p>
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
    return "비를 피할 우산과 우비는 골랐지만 장바구니는 빠졌어요. 다음 날에도 앉을 자리에 쓸 돗자리가 빠졌어요.";
  if (o.code === "L1" && a === "점양말" && b === "줄양말")
    return "‘점이 있는 것 말고’와 ‘줄무늬가 있는 것 말고’라는 두 부탁에서 빼야 할 물건을 골랐어요.";
  if (o.code === "M4" && a === "단추 / 바늘" && b === "양초 / 호루라기")
    return "두 번 모두 처음 본 그림 하나와 처음에 없던 그림 하나를 골랐어요.";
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
              ? "조금 더 연습하면 좋은 부분"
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
              ? "두 날의 검사를 마치면 담당자가 응답과 난이도를 확인해요. 지금은 공통 연습을 해 볼 수 있어요."
              : "담당자가 응답과 난이도를 확인한 뒤 학습지를 만들 수 있어요."
            : focus.length
              ? reason(r.lookup[first.code], r)
              : "두 날 모두 필수 활동을 혼자 해냈어요. 매주 두 가지 영역을 연습해요."}
        </p>
        {!pending && (
          <div className="dose">
            <b>12주 동안 {weeks.length}회</b> {weeks.join(" · ")}주차에{" "}
            {labels[first.code]}
          </div>
        )}
        {!pending && additional.length > 0 && (
          <p className="extra">
            함께 연습할 부분　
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
            ? "먼저 해 보는 공통 연습"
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
              ? "맞춤 학습지 24장을 만들었어요"
              : r.pending.length
                ? "학습지 자동 구성 예시"
                : "내 검사 결과로 학습지 만들기"}
          </h2>
          <p>
            {r.pending.length ? "검사와 담당자 확인 후 만들 수 있어요. " : ""}
            12주 · 매주 2장 · 총 24장 · 활동 72개
          </p>
        </div>
        <div className="gen-buttons">
          {ready || r.pending.length ? (
            <button className="soft" onClick={() => show((week - 1) * 2)}>
              {ready ? "학습지 미리보기" : "예시 미리보기"}
            </button>
          ) : (
            <button className="main build" onClick={create}>
              학습지 자동으로 만들기 <ArrowRightIcon />
            </button>
          )}
          {!plan && (
            <button className="outline" onClick={() => navigate("plan")}>
              12주 학습 계획 보기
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
          <summary>검사 결과가 어떻게 반영됐나요?</summary>
          <ol className="steps">
            <li>
              <b>1　검사 결과 확인</b>필수 활동 {skillCodes.length}가지의
              이틀간의 응답과 난이도를 확인했어요.
            </li>
            <li>
              <b>2　{labels[code]}</b>일반 구성　{typical[0]}주차부터{" "}
              {typical.length}회<br />내 학습지　{personal[0]}주차부터{" "}
              {personal.length}회
            </li>
            <li>
              <b>3　학습지 구성 완료</b>매주 서로 다른 두 영역에서 세 활동씩
              담았어요.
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
      <h2>12주 동안 무엇을 얼마나 연습하나요?{pending ? " · 예시" : ""}</h2>
      <p>
        막대는 영역별 학습지 수예요. 영역을 누르면 각 활동의 연습 주차를 볼 수
        있어요.
      </p>
      <div className="dist-body">
        <div className="volumes">
          {r.area.map(({ a, units }) => (
            <button key={a} aria-pressed={chosen === a} onClick={() => pick(a)}>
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
            </button>
          ))}
        </div>
        <div className="skill-dose">
          <h3>
            {areas[chosen]}　·　활동 {cells.length}개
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
                      <button key={n} onClick={() => navigate("plan", code, n)}>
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
      <h2>주차별 연습 계획{report.pending.length ? " · 예시" : ""}</h2>
      <p>
        주차를 누르면 활동 6개를 볼 수 있어요. 완료 횟수는 화면에서 연습한
        기록이에요.
      </p>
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
                aria-pressed={week === selected}
                onClick={() =>
                  choose ? choose(week) : navigate("plan", items[0].code, week)
                }
              >
                <span>
                  {week}주차{" "}
                  <small>
                    {count === 6
                      ? "완료"
                      : count || items.some((i) => i.last)
                        ? "연습 중"
                        : report.pending.length
                          ? "예시"
                          : "시작 전"}
                    　{count}/6
                  </small>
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
                <button onClick={() => show(j * 2)}>미리보기</button>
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
        <p>
          도움을 받아 마친 활동도 포함해요. 같은 활동을 여러 번 해도 한 번만
          세요.
        </p>
      </div>
      <button className="soft" onClick={() => navigate("plan")}>
        나의 12주 학습
      </button>
    </section>
  );
}
