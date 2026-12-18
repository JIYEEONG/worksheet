import React, { useState, useRef } from "react";
import { Generator, Roadmap, NextAction, Distribution } from "./Dashboard.jsx";
import { WeekActivities } from "../ResultOverview.jsx";
import { IconButton } from "../controls.jsx";
import {
  CaretLeftIcon,
  CaretRightIcon,
  CalendarBlankIcon,
  ChartBarIcon,
  BookOpenIcon,
  CheckCircleIcon,
} from "../icons.jsx";
import { useLearning } from "./Learning.jsx";

export function StudyPlan({
  session,
  save,
  navigate,
  link,
  initial,
  view,
  setView,
}) {
  const { path, report } = useLearning();
  const [week, setWeek] = useState(
    initial || path.items.find((i) => i.code === link)?.week || path.next.week,
  );
  const top = useRef(null);
  const items = path.items.filter((i) => i.week === week);
  const next =
    items.find(
      (i) => initial === week && i.code === link && !i.finished && !i.last,
    ) ??
    (items.includes(path.next)
      ? path.next
      : (items.find((i) => !i.finished && !i.last) ??
        items.find((i) => !i.finished) ??
        items[0]));
  function choose(n) {
    setWeek(n);
    setView("week");
    requestAnimationFrame(() =>
      top.current?.scrollIntoView({ block: "start" }),
    );
  }
  return (
    <>
      <div className="plan-head">
        <div>
          <h1>나의 12주 학습{report.pending.length ? " 예시" : ""}</h1>
          <p>
            {report.pending.length ? (
              "검사와 확인을 마치면 맞춤 연습을 기록할 수 있어요."
            ) : (
              <>
                <CheckCircleIcon aria-hidden="true" /> 화면 연습 완료{" "}
                {path.completed} / 72개
              </>
            )}
          </p>
        </div>
        <div className="plan-switch" role="group" aria-label="12주 학습 보기">
          {[
            ["week", "주차별 활동", BookOpenIcon],
            [
              "volume",
              report.pending.length ? "학습량 예시" : "추천 학습량",
              ChartBarIcon,
            ],
            ["all", "전체 일정", CalendarBlankIcon],
          ].map(([key, text, Icon]) => (
            <button
              key={key}
              aria-pressed={view === key}
              onClick={() => setView(key)}
            >
              <Icon aria-hidden="true" />
              {text}
            </button>
          ))}
        </div>
      </div>
      {view === "volume" && <Distribution navigate={navigate} />}
      <Generator session={session} save={save} week={week} />
      {view === "week" ? (
        <section className="panel week-panel" ref={top}>
          <div className="week-switch">
            <IconButton
              className="soft"
              icon={CaretLeftIcon}
              label="이전 주"
              disabled={week === 1}
              onClick={() => choose(week - 1)}
            />
            <select
              aria-label="연습 주차"
              value={week}
              onChange={(e) => choose(Number(e.target.value))}
            >
              {Array.from({ length: 12 }, (_, j) => (
                <option key={j} value={j + 1}>
                  {j + 1}주차
                </option>
              ))}
            </select>
            <IconButton
              className="soft"
              icon={CaretRightIcon}
              label="다음 주"
              disabled={week === 12}
              onClick={() => choose(week + 1)}
            />
            <NextAction item={next} sticky />
          </div>
          <WeekActivities week={week} current={initial === week ? link : ""} />
          <button
            className="outline"
            onClick={() => navigate("manage", next.code, week)}
          >
            담당자용 · 학습지 제공과 기록
          </button>
        </section>
      ) : view === "all" ? (
        <Roadmap choose={choose} selected={week} />
      ) : null}
    </>
  );
}
