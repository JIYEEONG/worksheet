import { PracticeLink } from "./learning/Learning.jsx";
import React from "react";
import { domainCodes } from "./allocation.jsx";
import { domainNames } from "./assessment.jsx";
import { ArrowRightIcon, BookOpenIcon, ChartBarIcon } from "./icons.jsx";
import { difficultyLabels } from "./planning.jsx";
import { skillLabels } from "./Worksheets.jsx";
import "./overview.css";

function DomainChart({ areas, selected, onSelect }) {
  return (
    <section className="overview-chart" aria-labelledby="domain-heading">
      <h2 id="domain-heading">
        <ChartBarIcon /> 영역별 수행 결과
      </h2>
      <p>혼자 수행한 문항 중 충족한 비율</p>
      <div className="domain-bars">
        {areas.map(({ a, matched, good, f }, index) => {
          const rate = good ? Math.round((100 * matched) / good) : null;
          return (
            <button
              key={a}
              type="button"
              aria-pressed={selected === index}
              className={f ? "priority" : ""}
              aria-label={
                domainNames[index] +
                (f ? " 중점 연습" : "") +
                (good
                  ? ` ${good}문항 중 ${matched}문항 충족, ${rate}%`
                  : " 집계 전") +
                " 상세 결과 보기"
              }
              onClick={() => onSelect(index)}
            >
              <strong>{domainNames[index]}</strong>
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

function FirstWeek({ sheets, navigate }) {
  return (
    <section className="overview-week" aria-labelledby="week-heading">
      <h2 id="week-heading">
        <BookOpenIcon /> 1주차 세부 활동 <span>총 6개</span>
      </h2>
      <div className="week-sheets">
        {sheets.map(({ area, title, items, slot }) => (
          <div className="week-sheet" key={area}>
            <button
              type="button"
              onClick={() => navigate("plan", items[0].code, 1)}
              aria-label={`1주차 ${slot}장 ${title} 학습지 열기`}
            >
              <span>
                <small>
                  {slot}장 · {domainNames[domainCodes.indexOf(area)]}
                </small>
                {title}
              </span>
              <ArrowRightIcon />
            </button>
            <ol>
              {items.map((activity, index) => (
                <li
                  key={activity.id}
                  className={activity.need ? "priority" : ""}
                >
                  <span className="activity-number">
                    {(slot - 1) * 3 + index + 1}
                  </span>
                  <div>
                    <PracticeLink
                      code={activity.code}
                      level={activity.level}
                      title={skillLabels[activity.code]}
                      source="1주차 활동"
                    />
                    <small>
                      {difficultyLabels[activity.level]}
                      {activity.need ? " · 중점" : ""}
                    </small>
                    <p>{activity.prompt}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ResultOverview({ report, selected, onSelect, navigate }) {
  const firstWeek = report.sheets.filter((sheet) => sheet.week === 1);
  const focus = firstWeek
    .flatMap((sheet) => sheet.items)
    .filter((item) => item.need);
  const provisional = report.pending.length > 0;
  const hasFocus = report.area.some((area) => area.f);
  const label = !report.done.length
    ? "구성 예시"
    : provisional
      ? "임시 계획"
      : "중점 연습";
  return (
    <div className="result-overview">
      <div className="priority-summary">
        <strong>{focus.length ? label : "1주차 계획"}</strong>
        <span>
          {focus.length
            ? focus
                .map(
                  (item) =>
                    domainNames[domainCodes.indexOf(item.code[0])] +
                    " · " +
                    skillLabels[item.code],
                )
                .join(", ")
            : !report.done.length
              ? "검사 전 활동 예시입니다."
              : hasFocus
                ? "이미 시작한 학습 계획의 순서를 유지합니다."
                : provisional
                  ? "검사가 끝나기 전까지는 공통 활동을 예시로 보여 드립니다."
                  : "여섯 영역을 고르게 연습합니다."}
        </span>
        {focus.length === 1 && (
          <PracticeLink
            code={focus[0].code}
            level={report.lookup[focus[0].code].level}
            source="검사 결과"
            short
          />
        )}
      </div>
      <div className="overview-grid">
        <DomainChart
          areas={report.area}
          selected={selected}
          onSelect={onSelect}
        />
        <FirstWeek sheets={firstWeek} navigate={navigate} />
      </div>
    </div>
  );
}
