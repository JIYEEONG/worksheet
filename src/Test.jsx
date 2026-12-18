import React from "react";

import { localDate } from "./allocation.jsx";
import {
  questionsByNumber,
  JY,
  getQuestion,
  checkAnswer,
  tY,
} from "./assessment.jsx";
import {
  ArrowRightIcon,
  CheckIcon,
  QuestionIcon,
  UsersThreeIcon,
  PauseIcon,
  SpeakerHighIcon,
} from "./icons.jsx";
import { awning } from "./pictures.jsx";
import { Illustration } from "./Illustrations.jsx";
import { timestamp } from "./session.jsx";
import {
  audioContext,
  playTone,
  stopSpeech,
  speak,
  Modal,
  ProgressBar,
} from "./controls.jsx";
const startQuestion = (C) => ({
  id: C,
  i: 0,
  sel: [],
  parts: [],
  date: localDate(),
  at: Date.now(),
  start: timestamp(),
  help: false,
  invalid: false,
});
const practiceQuestion = {
  opt: ["두부", "사과", "우유", "양파"],
  title: "사과와 우유를 골라 보세요.",
  labels: true,
  multi: true,
  ok: [[2, 3]],
};
function OptionPicture({ v: value, alt = false }) {
  return (
    <span className="nrArt" aria-hidden="true">
      <Illustration n={value} alt={alt} />
    </span>
  );
}
function Test({ d: session, block, save, leave, finishBlock }) {
  var MA, JA;
  const h = session.progress,
    a = h.id,
    b = !a,
    e = session.contexts[block.key],
    i = questionsByNumber[a],
    n = b ? [practiceQuestion] : getQuestion(a, e),
    Y = n[h.i],
    [x, U] = React.useState(""),
    [l, c] = React.useState(""),
    [V, H] = React.useState(false),
    [K, W] = React.useState(""),
    j = React.useRef(null),
    [z, L] = React.useState(false),
    u = React.useRef(),
    $ = React.useRef(0),
    CA = a + "-" + h.i,
    GA = block.q.indexOf(a),
    f = (X, BA = {}) => ({
      at: timestamp(),
      n: a,
      step: h.i,
      kind: X,
      ...BA,
    });
  function P(X, BA, QA) {
    save(
      {
        progress: {
          ...h,
          ...X,
        },
      },
      f(BA, QA),
    );
  }
  function DA() {
    ($.current++, clearTimeout(u.current), stopSpeech(), L(false));
  }
  React.useEffect(() => {
    var X;
    return (
      (X = j.current) == null ||
        X.focus({
          preventScroll: true,
        }),
      window.scrollTo(0, 0),
      H(false),
      c(""),
      W(""),
      () => {
        (clearTimeout(u.current), $.current++, stopSpeech());
      }
    );
  }, [CA]);
  function pA(X) {
    var CS;
    const BA = h.sel,
      QA = BA.includes(X);
    if (!QA && Y.multi && BA.length >= (Y.max || (Y.partition && 2) || 1 / 0)) {
      W("다른 그림을 고르려면 먼저 누른 그림을 한 번 더 눌러 주세요.");
      return;
    }
    W("");
    const cA = QA ? BA.filter((wS) => wS !== X) : Y.multi ? [...BA, X] : [X];
    if (e.regions && !b) {
      const wS = {
        ...((CS = session.heat) == null ? void 0 : CS[a]),
      };
      ((wS[X] = (wS[X] || 0) + 1),
        save({
          heat: {
            ...session.heat,
            [a]: wS,
          },
        }));
    }
    P(
      {
        sel: cA,
      },
      QA ? "선택 취소" : "선택",
      {
        value: Y.opt[X - 1],
        index: X,
        sel: cA,
      },
    );
  }
  function OA(X = false) {
    (DA(), U(""));
    let BA = {
      scored: !!Y.ok,
      speech: !!Y.speech,
      choice: h.sel,
      values: h.sel.map((HA) => Y.opt[HA - 1]),
      pass: checkAnswer(Y, h.sel),
      title: Y.title,
      options: Y.opt,
      at: timestamp(),
      signal: Y.signal,
      signalOK: h.played,
      started: h.start,
    };
    const QA = [...h.parts, BA],
      cA = h.i + 1 >= n.length,
      CS = f(X ? "문항 건너뜀" : cA ? "문항 마침" : "단계 마침", {
        sel: h.sel,
      });
    if (!cA && !X) {
      save(
        {
          progress: {
            ...h,
            parts: QA,
            i: h.i + 1,
            sel: [],
            played: false,
            start: timestamp(),
          },
        },
        CS,
      );
      return;
    }
    const wS = {
        parts: QA,
        help: h.help,
        invalid: !!h.invalid,
        skipped: X,
        date: h.date,
        changedDay: h.date !== localDate(),
        at: h.at,
        end: Date.now(),
        context: e,
      },
      XS = b
        ? session.rows
        : {
            ...session.rows,
            [a]: wS,
          },
      DS = block.q.find((HA) => !XS[HA]),
      v = save(
        {
          rows: XS,
          progress: DS ? startQuestion(DS) : null,
          practiced: true,
        },
        CS,
      );
    !DS && v && finishBlock();
  }
  const d = () => {
    DA();
    const X = $.current;
    (P({}, "안내 다시 듣기"),
      speak(Y.title, (BA) => {
        !BA &&
          X === $.current &&
          W("음성 안내를 재생할 수 없습니다. 글을 읽어 주세요.");
      }));
  };
  function y() {
    DA();
    const X = $.current;
    L(true);
    const BA = (QA) => {
      X === $.current &&
        ($.current++,
        clearTimeout(u.current),
        L(false),
        c(QA ? "done" : "fail"),
        P(
          {
            played: QA,
            invalid: h.invalid || !QA || h.played,
          },
          QA ? "낱말 재생" : "음성 재생 실패",
        ));
    };
    ((u.current = setTimeout(() => BA(false), 9e3)), speak(Y.listen, BA));
  }
  function EA() {
    (DA(), L(true));
    const X = playTone(Y.signal !== false);
    u.current = setTimeout(() => {
      (L(false),
        c("done"),
        P(
          {
            played: true,
            invalid:
              h.invalid ||
              !e.bell ||
              !X ||
              (audioContext == null ? void 0 : audioContext.state) !==
                "running",
          },
          X ? "신호 구간 완료" : "신호 실패",
        ));
    }, 950);
  }
  const bA = !!(Y.signal || Y.listenTone),
    iA = bA && !h.played,
    R =
      Y.intro ||
      Y.wait ||
      Y.speech ||
      Y.optional ||
      (Y.listen && h.played) ||
      (Y.partition && h.sel.length === 2) ||
      (!Y.partition && h.sel.length > 0),
    F = Y.grid || "",
    _ = F === "square" || F === "cross",
    SA = b
      ? "다시 누르면 선택이 취소돼요."
      : Y.speech
        ? "답한 뒤 ‘말했어요’를 누르세요."
        : Y.partition
          ? "한 무리로 묶을 그림 두 장을 고르세요."
          : Y.wait
            ? "약속을 기억하면서 그림을 넘겨 주세요."
            : Y.intro
              ? "다 본 뒤 ‘준비됐어요’를 누르세요."
              : Y.listen
                ? "낱말이 끝나면 다음으로 넘어가세요."
                : Y.order
                  ? "누른 순서대로 번호가 붙어요."
                  : Y.multi
                    ? "해당하는 그림을 모두 골라 주세요."
                    : Y.optional
                      ? "준비되면 다음으로 넘어가세요."
                      : "다른 답을 누르면 바뀌어요.";
  return (
    <div className="nrTask">
      <header>
        <h2>{b ? "장보기 연습" : tY[i.code]}</h2>
        <span>{!b && GA + 1 + " / " + block.q.length}</span>
        <button
          onClick={() => {
            (DA(),
              P(
                {
                  invalid: h.invalid || z,
                },
                "잠시 쉬기",
              ),
              U("pause"));
          }}
        >
          <PauseIcon weight="fill" />
          {"잠시 쉬기"}
        </button>
      </header>
      <ProgressBar n={b ? 0 : GA + 1} max={block.q.length} />
      <section
        style={{
          "--awning": "url(" + awning + ")",
        }}
        className={"nrPlay " + (_ ? "matrix" : "")}
      >
        <h1 tabIndex="-1" ref={j}>
          {Y.title}
        </h1>
        <div className="nrHint" aria-live="polite">
          {K || SA}
          {n.length > 1 && !Y.listen && !Y.wait && (
            <b className="nrSub">
              {h.i + 1}
              {" / "}
              {n.length}
            </b>
          )}
        </div>
        {h.help && (
          <div className="nrWarn">
            <UsersThreeIcon aria-hidden="true" /> 안내자와 함께 푸는 중
          </div>
        )}
        {Y.match && (
          <div className="nrReference">
            <OptionPicture v={Y.match} />
          </div>
        )}
        {Y.gap && (
          <div className="nrGap">
            <OptionPicture v={Y.gap === 1 ? "높음" : "낮음"} />
            <span>{"?"}</span>
            <OptionPicture v={Y.gap === 1 ? "낮음" : "높음"} />
          </div>
        )}
        {((MA = Y.pictures) == null ? void 0 : MA.length) > 0 && (
          <div className={"nrRefs " + (Y.speech || Y.intro ? "big" : "")}>
            {Y.pictures.map((X, BA) => (
              <OptionPicture key={BA} v={X} />
            ))}
          </div>
        )}
        {Y.speech && !((JA = Y.pictures) != null && JA.length) && (
          <div className="nrSpeech">
            <SpeakerHighIcon weight="duotone" />
            {"천천히 말씀해 주세요."}
          </div>
        )}
        {Y.listen && (
          <div className="nrSound">
            {V ? (
              <b>{Y.listen}</b>
            ) : (
              <button disabled={z} onClick={y}>
                <SpeakerHighIcon />
                {z ? "듣는 중" : h.played ? "한 번 더 듣기" : "낱말 듣기"}
              </button>
            )}
            {l === "fail" && <p>{"소리를 재생할 수 없어요."}</p>}
            {!z && !h.played && (
              <button
                className="soft"
                onClick={() => {
                  (H(true),
                    P(
                      {
                        played: true,
                        invalid: true,
                      },
                      "글자 대체",
                    ));
                }}
              >
                {"글자로 보기"}
              </button>
            )}
          </div>
        )}
        {bA && (
          <div className="nrTone">
            {iA ? (
              <button disabled={z} onClick={EA}>
                {z
                  ? "잠시 기다려 주세요"
                  : Y.listenTone
                    ? "소리 확인"
                    : "마지막 장면 열기"}
              </button>
            ) : (
              <small>{"그림을 확인해 주세요."}</small>
            )}
          </div>
        )}
        {Y.opt && !iA && (
          <div
            className={
              "nrChoices " +
              F +
              (Y.text ? " justText" : "") +
              (Y.row ? " cue" + Y.row : "") +
              (Y.opt.length > 4 ? " many" : "")
            }
            style={{
              "--cols": Y.opt.length,
            }}
          >
            {Y.opt.map((X, BA) => {
              const QA = BA + 1,
                cA = h.sel.indexOf(QA),
                CS = cA >= 0;
              return (
                <button
                  key={CA + "-" + BA}
                  className={"nrTile " + (Y.frame === QA ? "outlined" : "")}
                  aria-pressed={CS}
                  aria-label={Y.text ? X : BA + 1 + "번 " + X}
                  onClick={() => {
                    if (Y.wait) {
                      P(
                        {
                          invalid: true,
                          sel: [QA],
                        },
                        "신호 전 선택",
                        {
                          index: QA,
                        },
                      );
                      return;
                    }
                    pA(QA);
                  }}
                >
                  {Y.frame === QA && <i>{Y.dir}</i>}
                  {CS && (
                    <em>{Y.order ? cA + 1 : <CheckIcon weight="bold" />}</em>
                  )}
                  {!Y.text && <OptionPicture v={X} alt={Y.alt} />}
                  {(Y.labels || Y.text) && <span>{JY[X] || X}</span>}
                </button>
              );
            })}
          </div>
        )}
        {e.regions && !b && (
          <button
            className="soft"
            onClick={() => {
              const X = {
                ...session.heat,
              };
              block.q.forEach((QA) => delete X[QA]);
              const BA = {
                ...session.rows,
              };
              (block.q.forEach((QA) => {
                BA[QA] &&
                  (BA[QA] = {
                    ...BA[QA],
                    context: {
                      ...BA[QA].context,
                      regions: false,
                    },
                  });
              }),
                save(
                  {
                    rows: BA,
                    heat: X,
                    contexts: {
                      ...session.contexts,
                      [block.key]: {
                        ...e,
                        regions: false,
                      },
                    },
                  },
                  f("위치 집계 철회"),
                ));
            }}
          >
            {"위치 집계 중단"}
          </button>
        )}
        <div className="nrActions">
          <button onClick={d} disabled={z}>
            <SpeakerHighIcon />
            {"다시 듣기"}
          </button>
          {!b && (
            <button disabled={h.help || z} onClick={() => U("help")}>
              <QuestionIcon aria-hidden="true" />
              {"도움"}
            </button>
          )}
          <button
            className="nrSkip"
            disabled={z}
            onClick={() => (b ? OA(true) : U("skip"))}
          >
            {b ? "연습 생략" : "이 문제 넘기기"}
          </button>
          <button
            className="main nrNext"
            disabled={!!(z || iA || !R)}
            onClick={() => OA(false)}
          >
            {b
              ? "연습 마치기"
              : Y.speech
                ? "말했어요"
                : Y.intro
                  ? "준비됐어요"
                  : GA === block.q.length - 1 && h.i === n.length - 1
                    ? "회차 마치기"
                    : "다음"}
            <ArrowRightIcon />
          </button>
        </div>
      </section>
      {x && (
        <Modal
          title={
            x === "pause"
              ? "잠시 쉬어 가세요"
              : x === "skip"
                ? "이 문제를 넘길까요?"
                : "안내자의 도움을 받을까요?"
          }
          close={() => U("")}
        >
          <p>
            {x === "pause"
              ? "지금까지의 선택을 이 기기에 저장했어요."
              : x === "skip"
                ? "답을 잘 모르거나 불편하면 다음으로 넘어가세요."
                : "도움을 받았다고 기록합니다. 안내자와 함께 풀어 보세요."}
          </p>
          <footer>
            <button
              className="soft"
              onClick={() => {
                x === "pause"
                  ? (save({}, f("중단 후 인계")), leave())
                  : x === "skip"
                    ? OA(true)
                    : (P(
                        {
                          help: true,
                        },
                        "도움 요청",
                      ),
                      U(""));
              }}
            >
              {x === "pause"
                ? "오늘 그만하기"
                : x === "skip"
                  ? "넘기기"
                  : "도움 받기"}
            </button>
            <button
              className="main"
              onClick={() => {
                (U(""), x === "pause" && save({}, f("다시 시작")));
              }}
            >
              {"계속할게요"}
            </button>
          </footer>
        </Modal>
      )}
    </div>
  );
}
export { startQuestion, Test };
