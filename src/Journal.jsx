import { PracticeHistory, PracticeLink } from "./learning/Learning.jsx";
import React from "react";
import { Progress } from "./learning/Dashboard.jsx";

import { questionsByNumber } from "./assessment.jsx";
import { ProgressReport } from "./progress.jsx";
import { DownloadSimpleIcon } from "./icons.jsx";
import { padNumber, levelLabels } from "./session.jsx";
import { dayLabel } from "./controls.jsx";
import { countAnswers } from "./Home.jsx";
function Journal({ d: session, blocks, go: navigate }) {
  function M() {
    const G = new Blob([JSON.stringify(session, null, 2)], {
        type: "application/json",
      }),
      h = URL.createObjectURL(G),
      a = document.createElement("a");
    ((a.href = h),
      (a.download = "carefor-session.json"),
      a.click(),
      setTimeout(() => URL.revokeObjectURL(h), 1e3));
  }
  return (
    <React.Fragment>
      <div className="nrTitle">
        <div>
          <small>{"현재 브라우저　/　가상 체험"}</small>
          <h1>{"나의 학습 기록"}</h1>
        </div>
        <button className="soft" onClick={M}>
          <DownloadSimpleIcon />
          {"기록 저장"}
        </button>
      </div>
      <Progress navigate={navigate} />
      <PracticeHistory />
      <details className="staff">
        <summary>담당자용 · 학습지 기록과 검사 내역</summary>
        <ProgressReport d={session} go={navigate} />
        {session.snapshot && (
          <section className="nrBox">
            <h2>
              {session.snapshot.kind}
              {"　/　학습 일지"}
            </h2>
            <p>{"학습 계획에서 활동마다 결과를 선택하면 여기에 저장됩니다."}</p>
            {session.snapshot.sheets
              .filter((G) =>
                G.items.some((h) => {
                  var a;
                  return (a = session.journal) == null ? void 0 : a[h.id];
                }),
              )
              .map((G) => (
                <div key={G.title} className="nrJournal">
                  <b>
                    {G.week}
                    {"주　"}
                    {G.title}
                  </b>
                  {G.items
                    .filter((h) => {
                      var a;
                      return (a = session.journal) == null ? void 0 : a[h.id];
                    })
                    .map((h) => (
                      <p key={h.id}>
                        {h.name}
                        {"　"}
                        {levelLabels[h.level]}
                        {"　/　"}
                        {session.journal[h.id]}{" "}
                        <PracticeLink
                          code={h.code}
                          level={h.level}
                          outcome={session.journal[h.id]}
                          source={G.week + "주차 " + G.slot + "장"}
                          short
                        />
                      </p>
                    ))}
                </div>
              ))}
          </section>
        )}
        {(session.history || []).map((G, h) => (
          <details key={h} className="nrBox">
            <summary>
              {"이전 구성의 학습 일지　"}
              {new Date(G.at).toLocaleString("ko-KR")}
            </summary>
            {G.items.map((a) => (
              <p key={a.id}>
                {a.week}
                {"주　"}
                {a.title}
                {"　"}
                {a.name}
                {"　"}
                {a.result}
              </p>
            ))}
          </details>
        ))}
        <section className="nrBox">
          <h2>
            {"진행 기록 "}
            {Object.keys(session.rows).length}
            {"개"}
          </h2>
          <p>
            {
              "완료와 건너뜀을 함께 표시합니다. 활동의 세부 기록은 이 기기에만 저장됩니다."
            }
          </p>
          {blocks.map((G) => (
            <details key={G.key} className="nrCase">
              <summary>
                {dayLabel(G)}
                {"　"}
                {G.name}
                <small>
                  {countAnswers(G, session)}
                  {" / "}
                  {G.q.length}
                </small>
              </summary>
              {G.q.map((h) => {
                var b;
                let a = session.rows[h];
                return (
                  <div key={h} className="nrJournal">
                    <b>
                      {padNumber(h)}
                      {"　"}
                      {questionsByNumber[h].prompt}
                    </b>
                    <p>
                      {a
                        ? a.skipped
                          ? "건너뜀"
                          : a.parts.flatMap((e) => e.values).join(" → ") ||
                            "구두 응답 확인 필요"
                        : "미완료"}
                    </p>
                    {((b = session.heat) == null ? void 0 : b[h]) && (
                      <div className="nrHeat" aria-label="보기 순번별 터치 수">
                        {Object.entries(session.heat[h]).map(([e, i]) => (
                          <span
                            key={e}
                            style={{
                              backgroundColor:
                                "rgba(28,155,135," +
                                Math.min(0.45, 0.09 * i) +
                                ")",
                            }}
                          >
                            {e}
                            {"번 "}
                            {i}
                            {"회"}
                          </span>
                        ))}
                      </div>
                    )}
                    {a && (
                      <small>
                        {a.date}
                        {"　"}
                        {a.help ? "도움 사용" : ""}{" "}
                        {a.invalid ? "제시 조건 확인" : ""}
                      </small>
                    )}
                  </div>
                );
              })}
            </details>
          ))}
          {session.events.length > 0 && (
            <details className="nrCase">
              <summary>
                {"최근 활동 흐름"}
                <small>
                  {"전체 "}
                  {session.events.length}
                  {"건"}
                </small>
              </summary>
              {session.events
                .slice(-60)
                .reverse()
                .map((G, h) => (
                  <p key={h}>
                    {new Date(G.at).toLocaleTimeString("ko-KR")}
                    {"　"}
                    {G.n ? G.n + "번 " : ""}
                    {G.kind} {G.value || ""}
                  </p>
                ))}
            </details>
          )}
        </section>
      </details>
    </React.Fragment>
  );
}
export { Journal };
