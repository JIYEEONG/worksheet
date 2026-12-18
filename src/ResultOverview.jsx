import { PracticeLink } from "./learning/Learning.jsx";
import React from "react";
import { areas, levels, labels } from "./learning/path.js";
import { useLearning } from "./learning/Learning.jsx";
import { Preview } from "./learning/Preview.jsx";

import { BookOpenIcon, ChartBarIcon } from "./icons.jsx";

import "./overview.css";

function DomainChart({ areas: stats, selected, onSelect }) {
  return (
    <section className="overview-chart" aria-labelledby="domain-heading">
      <h2 id="domain-heading">
        <ChartBarIcon /> 검사에서 혼자 해낸 활동
      </h2>
      <p>혼자 답한 문항 중 맞힌 수와 비율</p>
      <div className="domain-bars">
        {stats.map(({ a, matched, good, f }, index) => {
          const rate = good ? Math.round((100 * matched) / good) : null;
          return (
            <button
              key={a}
              type="button"
              aria-pressed={selected === index}
              className={f ? "priority" : ""}
              aria-label={
                areas[a] +
                (f ? " 더 연습해요" : "") +
                (good
                  ? ` ${good}문항 중 ${matched}문항 충족, ${rate}%`
                  : " 집계 전") +
                " 상세 결과 보기"
              }
              onClick={() => onSelect(index)}
            >
              <strong>{areas[a]}</strong>
              <span className="score-track" aria-hidden="true">
                <span style={{ width: (rate ?? 0) + "%" }} />
              </span>
              <span className="score-count">
                {good ? matched + "/" + good : "—"}
              </span>
              <b>{good ? rate + "%" : "집계 전"}</b>
            </button>
          );
        })}
      </div>
      <small>영역을 누르면 문항별 결과를 볼 수 있어요.</small>
    </section>
  );
}

export function WeekActivities({ week = 1, current = "" }) {
  const { report, path } = useLearning();
  const [preview, show] = React.useState(null);
  return (
    <section className="overview-week" aria-labelledby="week-heading">
      <h2 id="week-heading">
        <BookOpenIcon /> {week}주차 세부 활동{" "}
        {report.pending.length ? "예시" : ""}
        <span>
          {path.items.filter((i) => i.week === week && i.finished).length} / 6개
          완료
        </span>
      </h2>
      <p className="lesson-note">
        장 제목을 누르면 학습지를 보고, 활동명을 누르면 같은 내용을 다른
        상황에서 연습해요.
      </p>
      <div className="week-sheets">
        {report.sheets
          .filter((s) => s.week === week)
          .map(({ area, title, slot }) => (
            <div className="week-sheet" key={slot}>
              <button
                type="button"
                onClick={() => show((week - 1) * 2 + slot - 1)}
                aria-label={
                  week + "주차 " + slot + "장 " + title + " 학습지 미리보기"
                }
              >
                <span>
                  <small>
                    {slot}장 · {areas[area]}
                  </small>
                  {title}
                </span>
                <BookOpenIcon />
              </button>
              <ol>
                {path.items
                  .filter((i) => i.week === week && i.slot === slot)
                  .map((i, j) => (
                    <li
                      key={i.id}
                      className={
                        (i.need && !report.pending.length ? "priority " : "") +
                        (current === i.code ? "chosen-item" : "")
                      }
                    >
                      <span className="activity-number">
                        {(slot - 1) * 3 + j + 1}
                      </span>
                      <div>
                        <PracticeLink {...i} title={labels[i.code]} />
                        <small>
                          {levels[i.level]}
                          {i.need && !report.pending.length
                            ? " · 우선 연습"
                            : ""}
                          {i.finished
                            ? " · 완료"
                            : i.last
                              ? " · " + i.last.status
                              : ""}
                        </small>
                        <p>{i.prompt}</p>
                      </div>
                    </li>
                  ))}
              </ol>
            </div>
          ))}
      </div>
      {preview !== null && <Preview start={preview} close={() => show(null)} />}
    </section>
  );
}

export function ResultOverview({ report, selected, onSelect }) {
  return (
    <div className="result-overview">
      <div className="overview-grid">
        <DomainChart
          areas={report.area.map((a) => ({
            ...a,
            f: !report.pending.length && a.f,
          }))}
          selected={selected}
          onSelect={onSelect}
        />
        <WeekActivities />
      </div>
    </div>
  );
}
