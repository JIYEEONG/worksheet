import React, { useRef, useState } from "react";
import { areas, labels, levels, weeksFor } from "./path.js";
import { Illustration, hasIllustration } from "../Illustrations.jsx";
import { questionsByNumber } from "../assessment.jsx";
import { useLearning } from "./Learning.jsx";

function Picture({ text }) {
  const name = text.replace(/^×\s*/, "");
  return (
    <span>
      {name === "물통" ? (
        <Illustration n="병" />
      ) : (
        hasIllustration(name) && <Illustration n={name} />
      )}{" "}
      {text}
    </span>
  );
}
function Content({ view }) {
  if (Array.isArray(view[0]))
    return (
      <table>
        <tbody>
          {view.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    );
  return (
    <div className="choices">
      {view.map((v, i) => (
        <div key={i}>
          {v.split(/\s+\/\s+/).map((t, j) => (
            <Picture key={j} text={t} />
          ))}
        </div>
      ))}
    </div>
  );
}
export function Preview({ start, close }) {
  const { report } = useLearning();
  const ref = useRef(null);
  const [index, pick] = useState(start);
  const [role, switchTo] = useState(0);
  const sheet = report.sheets[index];
  React.useEffect(() => {
    const el = ref.current;
    el.showModal();
    return () => el.close();
  }, []);
  React.useEffect(() => {
    ref.current.scrollTop = 0;
  }, [index, role]);
  return (
    <dialog
      className="paper-preview"
      ref={ref}
      onCancel={close}
      aria-label="학습지 미리보기"
    >
      <header>
        <div>
          <b>학습지 미리보기</b>
          <select
            aria-label="주차 선택"
            value={sheet.week}
            onChange={(e) => pick((+e.target.value - 1) * 2 + (index % 2))}
          >
            {Array.from({ length: 12 }, (_, i) => (
              <option key={i} value={i + 1}>
                {i + 1}주차
              </option>
            ))}
          </select>
          <select
            aria-label="학습지 선택"
            value={index % 2}
            onChange={(e) => pick(index - (index % 2) + Number(e.target.value))}
          >
            <option value="0">1장</option>
            <option value="1">2장</option>
          </select>
          <button onClick={close}>닫기</button>
        </div>
        <div>
          {["학습자용", "진행자용", "담당자용"].map((v, i) => (
            <button
              key={v}
              aria-pressed={role === i}
              onClick={() => switchTo(i)}
            >
              {v}
            </button>
          ))}
        </div>
      </header>
      <article className="paper">
        <b>
          {report.pending.length ? "구성 예시" : "맞춤 학습지"}　·　{sheet.week}
          주차 {sheet.slot}장　/　{areas[sheet.area]}
        </b>
        <h2>{sheet.title}</h2>
        {role === 0 && sheet.items.some((i) => i.setup) && (
          <p>진행자와 함께 준비한 뒤 시작하세요.</p>
        )}
        {sheet.items.map((i, j) => {
          const obs = report.lookup[i.code];
          return (
            <section key={i.id}>
              <b>
                0{j + 1}　{labels[i.code]} · {levels[i.level]}
              </b>
              <h3>{i.prompt}</h3>
              {role !== 2 && <Content view={i.view} />}
              {role === 0 ? (
                <div className="answer-line">
                  답을 쓰거나 손으로 짚어 보세요.
                </div>
              ) : role === 1 ? (
                <div className="answer-key">
                  <p>
                    <b>연습 목표</b>　{labels[i.code]}
                  </p>
                  <p>
                    <b>준비</b>　
                    {i.setup || "보기를 함께 확인하고 문제를 읽어 주세요."}
                  </p>
                  <p>
                    <b>정답·기대 행동</b>　{i.answer}
                  </p>
                  <p>
                    <b>도움말</b>　{i.hint}
                  </p>
                </div>
              ) : (
                <div>
                  <p>
                    {i.code} · {i.name}　{levels[i.level]} ({i.level})
                  </p>
                  <p>
                    {report.pending.length
                      ? "확인 전 예시"
                      : i.need
                        ? "두 날 모두 비교 활동을 해냈지만 목표 활동에 어려움이 있어 우선 배정했어요."
                        : "두 날 모두 혼자 해낸 기능을 유지하도록 배정했어요."}
                  </p>
                  <p>
                    연습 주차　{weeksFor(report.sheets, i.code).join(" · ")}주
                  </p>
                  {obs.nums.map((n, k) => (
                    <p key={n}>
                      {n}번 {questionsByNumber[n].role}　
                      {questionsByNumber[n].prompt}　
                      <b>
                        {obs.vals[k] == null
                          ? "확인 전"
                          : obs.vals[k]
                            ? "충족"
                            : "미충족"}
                      </b>
                    </p>
                  ))}
                </div>
              )}
            </section>
          );
        })}
        <footer>케어포 놀이마당　·　{index + 1} / 24</footer>
      </article>
    </dialog>
  );
}
