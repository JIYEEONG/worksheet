import { SkillPractice } from "./learning/Learning.jsx";
import React from "react";

import { domainCodes, skillCodes, skillNames } from "./allocation.jsx";
import {
  questionsByNumber,
  domainNames,
  QY,
  evaluateSkill,
} from "./assessment.jsx";
import { useLearning } from "./learning/Learning.jsx";
import { areas } from "./learning/path.js";
import {
  Generator,
  Recommendation,
  Distribution,
  Roadmap,
} from "./learning/Dashboard.jsx";
import { ArrowRightIcon } from "./icons.jsx";
import { ResultOverview } from "./ResultOverview.jsx";
import { ResultSummary } from "./Worksheets.jsx";
import { levelLabels, timestamp } from "./session.jsx";
import { dayLabel } from "./controls.jsx";
function Results({
  d: session,
  set: update,
  blocks,
  go: navigate,
  link,
  next,
  demo,
}) {
  const { report } = useLearning(),
    [selectedArea, selectArea] = React.useState(
      domainCodes.indexOf((link || report.target)[0]),
    );
  const detail = React.useRef(null);
  function showDomain(index) {
    selectArea(index);
    requestAnimationFrame(() => {
      detail.current?.focus({ preventScroll: true });
      detail.current?.scrollIntoView({ block: "start" });
    });
  }
  const i = report.obs,
    n = skillCodes.filter(
      (x) => evaluateSkill(session, x).need !== null && session.levels[x],
    ).length;
  function updateDecision(x, U, l, c) {
    update(
      {
        [x]: {
          ...session[x],
          [U]: l,
        },
        ...(x === "verdict"
          ? {
              confirm: {
                ...session.confirm,
                [c]: "",
              },
              levels: skillCodes.includes(c)
                ? {
                    ...session.levels,
                    [c]: "",
                  }
                : session.levels,
            }
          : {}),
        ...(x === "confirm"
          ? {
              levels: skillCodes.includes(c)
                ? {
                    ...session.levels,
                    [c]: "",
                  }
                : session.levels,
            }
          : {}),
        approved: false,
        prepared: false,
      },
      {
        kind: "담당자 확인",
        type: x,
        k: U,
        value: l,
        at: timestamp(),
      },
    );
  }
  return (
    <React.Fragment>
      <Recommendation navigate={navigate} next={next} demo={demo} />
      <Generator session={session} save={update} navigate={navigate} />
      {report.sim.length > 0 && (
        <div className="nrWarn">
          {"같은 날 미리 본 "}
          {report.sim.length}
          {
            "문항은 집계에서 제외했습니다. 전체 검사에서 미리보기 기록만 지울 수 있습니다."
          }
        </div>
      )}
      <ResultOverview
        report={report}
        selected={selectedArea}
        onSelect={showDomain}
        navigate={navigate}
      />
      <Distribution navigate={navigate} />
      <Roadmap navigate={navigate} />
      <h2 className="detail-anchor" ref={detail} tabIndex={-1}>
        {areas[domainCodes[selectedArea]]} 상세 결과
      </h2>
      <SkillPractice report={report} index={selectedArea} navigate={navigate} />
      <details id="review" className="staff">
        <summary>
          담당자용 · 검사 근거와 난이도 확인　{n} / {skillCodes.length}개
        </summary>
        <ResultSummary
          m={report}
          idx={selectedArea}
          go={navigate}
          next={next}
        />
        <div className="nrReport">
          <section className="nrBox">
            <h3>{"인지 영역"}</h3>
            {domainNames.map((x, U) => {
              const l = i.filter((c) => c.code[0] === domainCodes[U]);
              return (
                <button
                  key={x}
                  className="nrArea"
                  aria-pressed={selectedArea === U}
                  onClick={() => selectArea(U)}
                >
                  {x}
                  <small>
                    {"기록 "}
                    {report.area[U].seen}
                    {" / "}
                    {l.length * 4}
                  </small>
                </button>
              );
            })}
            <p>
              {"단계 확인 "}
              {n}
              {" / 19개"}
              <br />
              {"도움, 건너뜀, 구두 미확인은 충족 계산에서 제외합니다."}
            </p>
          </section>
          <section className="nrBox">
            <h2>{domainNames[selectedArea]}</h2>
            {i
              .filter((x) => x.code[0] === domainCodes[selectedArea])
              .map((x) => {
                const U = x.code;
                return (
                  <details
                    key={U}
                    className="nrCase"
                    open={link === U || void 0}
                  >
                    <summary>
                      {skillNames[U]}{" "}
                      <small>
                        {x.mid} {x.level ? " / " + levelLabels[x.level] : ""}
                      </small>
                    </summary>
                    {skillCodes.includes(U) && (
                      <button
                        className="soft"
                        onClick={() => navigate("plan", U)}
                      >
                        {skillNames[U]}
                        {" 학습지로 이동 "}
                        <ArrowRightIcon />
                      </button>
                    )}
                    <div className="nrDays">
                      {x.nums.map((l, c) => {
                        var K;
                        const V = questionsByNumber[l],
                          H = session.rows[l];
                        return (
                          <div key={l}>
                            <small>
                              {dayLabel({
                                day: V.visit,
                              })}{" "}
                              {V.role}
                              {"　"}
                              {V.id}
                            </small>
                            <p>{V.prompt}</p>
                            <b>
                              {H
                                ? (K = H.context) != null && K.sim
                                  ? "미리보기 제외"
                                  : H.skipped
                                    ? "건너뜀"
                                    : H.help
                                      ? "도움 사용"
                                      : H.invalid || H.changedDay
                                        ? "제시 조건 확인"
                                        : x.vals[c] === null
                                          ? "관찰 확인"
                                          : x.vals[c]
                                            ? "충족"
                                            : "미충족"
                                : "미수행"}
                            </b>
                            {H && (
                              <React.Fragment>
                                <small>{H.date}</small>
                                <p>
                                  {H.parts
                                    .flatMap((W) => W.values)
                                    .join(" → ") || "선택 기록 없음"}
                                </p>
                              </React.Fragment>
                            )}
                            {H &&
                              !H.skipped &&
                              H.parts.some((W) => W.speech) && (
                                <React.Fragment>
                                  <p>{V.accept}</p>
                                  <select
                                    aria-label={V.id + "번 관찰 기록"}
                                    value={session.verdict[l] || ""}
                                    onChange={(W) =>
                                      updateDecision(
                                        "verdict",
                                        l,
                                        W.target.value,
                                        U,
                                      )
                                    }
                                  >
                                    <option value="">{"발화 미확인"}</option>
                                    <option value="yes">
                                      {"직접 확인한 충족"}
                                    </option>
                                    <option value="no">
                                      {"직접 확인한 미충족"}
                                    </option>
                                  </select>
                                </React.Fragment>
                              )}
                          </div>
                        );
                      })}
                    </div>
                    <p>{questionsByNumber[x.nums[0]].boundary}</p>
                    <label>
                      {"담당자 판단"}
                      <select
                        value={session.confirm[U] || ""}
                        onChange={(l) =>
                          updateDecision("confirm", U, l.target.value, U)
                        }
                      >
                        <option value="">{"자동 검토 기준 유지"}</option>
                        {(x.canReview || session.confirm[U] === "same") && (
                          <option value="same">
                            {"같은 어려움 반복 확인"}
                          </option>
                        )}
                        <option value="hold">{"조건이 달라 판단 보류"}</option>
                      </select>
                    </label>
                    {skillCodes.includes(U) ? (
                      <React.Fragment>
                        <h3>{"새 활동으로 단계 확인"}</h3>
                        <p>{QY[U]}</p>
                        <label>
                          {"별도 수행 근거"}
                          <select
                            value={x.level}
                            disabled={x.need === null}
                            onChange={(l) =>
                              updateDecision("levels", U, l.target.value, U)
                            }
                          >
                            <option value="">{"미정"}</option>
                            <option value="A">
                              {"기초　/　단서 하나로 해결"}
                            </option>
                            <option value="B">{"기본　/　독립 수행"}</option>
                            <option value="C">
                              {"확장　/　조건을 더해 해결"}
                            </option>
                          </select>
                        </label>
                      </React.Fragment>
                    ) : (
                      <p>
                        {
                          "추가 관찰용입니다. 이번 주기의 배정에는 포함하지 않습니다."
                        }
                      </p>
                    )}
                  </details>
                );
              })}
          </section>
        </div>
      </details>
    </React.Fragment>
  );
}
export { Results };
