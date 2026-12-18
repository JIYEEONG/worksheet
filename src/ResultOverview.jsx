import { DomainTag } from "./learning/DomainTag.jsx";
import { PracticeLink } from "./learning/Learning.jsx";
import React from "react";
import { areas, domainLabel, levels, labels } from "./learning/path.js";
import { useLearning } from "./learning/Learning.jsx";
import { Modal } from "./controls.jsx";
import { Preview } from "./learning/Preview.jsx";

import {
  BookOpenIcon,
  ChartBarIcon,
  CaretRightIcon,
  CheckCircleIcon,
} from "./icons.jsx";

import "./overview.css";

export function ResultOverview({ report, onSelect }) {
  const stats = report.area;
  const correct = stats.reduce((sum, a) => sum + a.matched, 0);
  const answered = stats.reduce((sum, a) => sum + a.good, 0);
  return (
    <section className="overview-chart" aria-labelledby="domain-heading">
      <header>
        <h1 id="domain-heading">
          <ChartBarIcon aria-hidden="true" />
          검사 결과
        </h1>
        <div className="test-total">
          {answered ? (
            <>
              <strong>{correct}</strong> / {answered}문항
            </>
          ) : (
            "집계 전"
          )}
        </div>
      </header>
      <p>혼자 답한 문항 중 맞힌 수와 비율</p>
      <div className="domain-bars">
        {stats.map(({ a, matched, good, f }, index) => {
          const rate = good ? Math.round((100 * matched) / good) : null;
          return (
            <button
              key={a}
              type="button"
              aria-haspopup="dialog"
              className={f && !report.pending.length ? "priority" : ""}
              aria-label={
                domainLabel(a) +
                " · " +
                areas[a] +
                (f && !report.pending.length ? " 우선 연습" : "") +
                (good
                  ? ` ${good}문항 중 ${matched}문항 충족, ${rate}%`
                  : " 집계 전") +
                " 상세 결과 보기"
              }
              onClick={() => onSelect(index)}
            >
              <strong>
                {domainLabel(a)}
                <span className="domain-caption">{areas[a]}</span>
              </strong>
              <span className="score-track" aria-hidden="true">
                <span style={{ width: (rate ?? 0) + "%" }} />
              </span>
              <span className="score-count">
                {good ? matched + "/" + good : "—"}
              </span>
              <b>{good ? rate + "%" : "집계 전"}</b>
              <CaretRightIcon aria-hidden="true" />
            </button>
          );
        })}
      </div>
    </section>
  );
}

export function WeekActivities({ week = 1, current = "" }) {
  const { report, path } = useLearning();
  const [preview, show] = React.useState(null);
  return (
    <section className="overview-week" aria-labelledby="week-heading">
      <h2 id="week-heading">
        <BookOpenIcon aria-hidden="true" /> {week}주차 세부 활동{" "}
        {report.pending.length ? "예시" : ""}
        <span>
          {path.items.filter((i) => i.week === week && i.finished).length} / 6개
          완료
        </span>
      </h2>
      <div className="week-sheets">
        {report.sheets
          .filter((s) => s.week === week)
          .map(({ area, title, slot }) => (
            <div className="week-sheet" key={slot}>
              <button
                type="button"
                onClick={() => show((week - 1) * 2 + slot - 1)}
                aria-label={
                  week +
                  "주차 " +
                  slot +
                  "장 " +
                  domainLabel(area) +
                  " " +
                  title +
                  " 학습지 미리보기"
                }
              >
                <span>
                  <small>
                    {slot}장 · {domainLabel(area)} · {areas[area]}
                  </small>
                  {title}
                </span>
                <span className="sheet-link">
                  <BookOpenIcon aria-hidden="true" />
                  보기
                </span>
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
                        <PracticeLink {...i} title={labels[i.code]}>
                          <small>
                            {levels[i.level]}
                            {i.need && !report.pending.length
                              ? " · 우선 연습"
                              : ""}
                            {i.finished ? (
                              <>
                                <CheckCircleIcon
                                  aria-hidden="true"
                                  weight="fill"
                                />{" "}
                                완료
                              </>
                            ) : i.last ? (
                              " · " + i.last.status
                            ) : (
                              ""
                            )}
                          </small>
                        </PracticeLink>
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

function reason(o, r) {
  const a = r.responses[o.nums[0]],
    b = r.responses[o.nums[2]];
  if (o.code === "E1" && a === "우산 / 우비" && b === "모자 / 양산")
    return "두 가지 일을 준비할 때 첫날은 장바구니, 다음 날은 돗자리가 빠졌어요.";
  if (o.code === "L1" && a === "점양말" && b === "줄양말")
    return "두 번 모두 ‘이것 말고’라고 한 물건을 골랐어요.";
  if (o.code === "M4" && a === "단추 / 바늘" && b === "양초 / 호루라기")
    return "두 번 모두 처음 본 두 그림 중 하나를 다른 그림과 헷갈렸어요.";
  return null;
}

export function AreaDetails({ report, index, close }) {
  const area = report.area[index];
  const skills = report.obs.filter((o) => o.code[0] === area.a);
  return (
    <Modal title={domainLabel(area.a) + " 상세 결과"} close={close}>
      <div className="area-details">
        <strong>{areas[area.a]}</strong>
        <p>
          {area.good
            ? "혼자 답한 " +
              area.good +
              "문항 중 " +
              area.matched +
              "문항을 맞혔어요."
            : "아직 집계할 응답이 없어요."}
        </p>
        <ul>
          {skills.map((o) => (
            <li key={o.code}>
              <strong>
                <DomainTag code={o.code} /> {labels[o.code]}
              </strong>
              <span>
                {o.good
                  ? o.pass + " / " + o.good + "문항"
                  : o.valid.length
                    ? "확인 필요"
                    : "검사 전"}
              </span>
            </li>
          ))}
        </ul>
        {skills
          .filter((o) => o.focus)
          .map((o) => {
            const text = reason(o, report);
            return text && <p key={o.code}>{text}</p>;
          })}
        {area.seen > area.good && (
          <p>
            도움받거나 건너뛴 문항과 확인이 필요한 응답은 집계에서 제외해요.
          </p>
        )}
      </div>
    </Modal>
  );
}
