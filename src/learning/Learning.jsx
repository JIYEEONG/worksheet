import React, { createContext, useContext, useRef, useState } from "react";
import { labels as skillNames, schedule } from "./path.js";
import { speak, stopSpeech } from "../controls.jsx";
import { BookOpenIcon, ArrowRightIcon } from "../icons.jsx";
import { guidance, guided, recommend, stages } from "./recommend.js";
import { artwork } from "./Artwork.jsx";
import "./shapes.css";
import "./learning.css";

const Practice = createContext(null);

export function LearningProvider({ session, report, save, children }) {
  const [active, open] = useState(null);
  const records = session.practice ?? [];
  const path = schedule(session, report);
  function store(record) {
    return save(
      { practice: [...records, record] },
      {
        kind: "연결 학습",
        id: record.id,
        result: record.status,
        at: record.at,
      },
    );
  }
  return (
    <Practice.Provider value={{ records, open, path, report }}>
      {children}
      {active && (
        <PracticeDialog
          key={active.activity ?? active.code}
          plan={active}
          store={store}
          close={() => open(null)}
        />
      )}
    </Practice.Provider>
  );
}

export function useLearning() {
  return useContext(Practice);
}
function usePlan({ code, level, outcome, source, activity, week }) {
  const { records, open } = useLearning();
  const plan = recommend(code, level, records, outcome, source, activity);
  return { ...plan, start: () => open({ ...plan, week }) };
}
export function PracticeLink(props) {
  const plan = usePlan(props);
  if (props.action)
    return (
      <button
        type="button"
        className={props.primary ? "main launch" : "soft launch-small"}
        onClick={plan.start}
      >
        {props.action}
        <ArrowRightIcon />
      </button>
    );
  if (props.title)
    return (
      <button
        type="button"
        className="practice-title"
        onClick={plan.start}
        aria-label={props.title + " 연습 시작"}
      >
        <strong>{props.title}</strong>
        <ArrowRightIcon />
      </button>
    );
  return (
    <button
      type="button"
      className="soft practice-link"
      onClick={plan.start}
      aria-label={
        skillNames[props.code] +
        " " +
        (plan.q ? "그림 연습" : "진행자 활동") +
        " 시작"
      }
    >
      <BookOpenIcon />
      {props.short
        ? plan.q
          ? "그림 연습"
          : "함께 연습"
        : plan.q
          ? plan.action +
            " · " +
            plan.q.title +
            " (" +
            stages[plan.q.level] +
            ")"
          : guided[props.code][0]}
    </button>
  );
}

function SkillRow({ result, report, navigate }) {
  const { code, level, need } = result;
  const plan = usePlan({ code, level, source: "검사 결과" });
  const sheet = report.sheets.find((s) =>
    s.items.some((item) => item.code === code),
  );
  const tag =
    need === 1
      ? "더 연습해요"
      : need === 0
        ? "지금처럼 꾸준히 해요"
        : result.valid.length
          ? "한 번 더 확인해요"
          : "아직 검사 전이에요";
  const reason =
    need === 1
      ? "서로 다른 날 같은 활동에서 두 번 어려움이 있었어요."
      : need === 0
        ? "두 번의 검사에서 모두 혼자 해냈어요."
        : "아직 연습량을 정하기에 기록이 충분하지 않아요.";
  const note = !plan.q
    ? "이 기능의 그림 문항이 없어 진행자 활동으로 연습합니다."
    : plan.missing
      ? stages[plan.assigned] +
        " 단계에 맞는 그림 문제가 없어 같은 기능의 별도 연습을 안내합니다."
      : !level
        ? "단계 확인 전 공통 연습입니다."
        : "";
  return (
    <li data-skill={code}>
      <div>
        <strong>
          <span className={need === 1 ? "emphasis" : ""}>{tag}</span>
          {skillNames[code]}
        </strong>
        <p>
          {reason} {guidance[code]}
        </p>
        {note && <small>{note}</small>}
      </div>
      <div className="skill-actions">
        <button type="button" className="soft" onClick={plan.start}>
          {plan.q
            ? plan.q.title + " · " + stages[plan.q.level]
            : guided[code][0]}{" "}
          <ArrowRightIcon />
        </button>
        {sheet && (
          <button
            type="button"
            onClick={() => navigate("plan", code, sheet.week)}
          >
            {sheet.week}주차 학습지
          </button>
        )}
      </div>
    </li>
  );
}

export function SkillPractice({ report, index, navigate }) {
  const area = report.area[index].a;
  const ranked = report.obs
    .filter((r) => r.code[0] === area)
    .sort(
      (a, b) =>
        Number(b.focus) - Number(a.focus) ||
        Number(!!b.valid.length) - Number(!!a.valid.length),
    );
  return (
    <section className="skill-practice">
      <h3>결과에 맞는 연습</h3>
      <p>
        같은 기능을 다른 장면에서 연습해요. 연습 기록은 검사 점수에 포함되지
        않아요.
      </p>
      <ul>
        {ranked.map((r) => (
          <SkillRow
            key={r.code}
            result={r}
            report={report}
            navigate={navigate}
          />
        ))}
      </ul>
    </section>
  );
}

export function PracticeHistory() {
  const { records, path } = useContext(Practice);
  if (!records.length) return null;
  return (
    <section className="nrBox practice-history">
      <h2>화면 연습 기록</h2>
      <p>최근 순으로 표시합니다. 검사 결과와 별도로 보관합니다.</p>
      {[...records].reverse().map((r, i) => (
        <div key={r.at + "-" + i}>
          <div>
            <strong>
              {skillNames[r.skill]} · {r.title}
            </strong>
            <p>
              {r.source} · {new Date(r.at).toLocaleDateString("ko-KR")} ·{" "}
              {r.status}
              {r.first !== null && r.answer !== null && r.first !== r.answer
                ? " · 다시 선택"
                : ""}
              {r.hint ? " · 도움말 사용" : ""}
              {r.reviewed ? " · 그림 다시 봄" : ""}
            </p>
          </div>
          <PracticeLink
            {...path.items.find((i) => i.activity && i.activity === r.activity)}
            code={r.skill}
            level={r.assignedLevel}
            source="활동 일지"
          />
        </div>
      ))}
    </section>
  );
}

function PracticeDialog({ plan, store, close }) {
  const ref = useRef(null);
  const [current, setCurrent] = useState(plan.q);
  const [round, setRound] = useState(0);
  const suspend = useRef(null);
  function leave() {
    if (!suspend.current || suspend.current()) close();
  }
  React.useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => {
      stopSpeech();
      dialog.close();
    };
  }, []);
  function change(q) {
    stopSpeech();
    setCurrent(q);
    setRound((i) => i + 1);
    ref.current.scrollTop = 0;
  }
  return (
    <dialog
      className="linked-practice"
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        leave();
      }}
      aria-label="결과에 맞는 연습"
    >
      <div className="practice-top">
        <b>
          {current ? "그림 연습" : "진행자와 함께"} · {skillNames[plan.code]}
        </b>
        <button className="soft" onClick={leave}>
          닫기
        </button>
      </div>
      <Round
        initialHint={round === 0 ? plan.showHint : current?.assist}
        resume={round === 0 ? plan.resume : null}
        suspend={suspend}
        key={round}
        plan={plan}
        current={current}
        change={change}
        close={close}
        store={store}
      />
    </dialog>
  );
}

function Round({
  plan,
  current: q,
  change,
  store,
  close,
  suspend,
  initialHint,
  resume,
}) {
  const { records, path } = useLearning();
  const [audioError, setAudioError] = useState(false);
  const upcoming =
    plan.activity &&
    path.items.find(
      (i) =>
        i.week === plan.week &&
        !i.finished &&
        i.activity !== plan.activity &&
        !i.last,
    );
  const memory = q?.code === "M";
  const [hidden, setHidden] = useState(false);
  const [hiddenAt, setHiddenAt] = useState(null);
  const [reviewed, setReviewed] = useState(
    !!(resume?.reviewed || resume?.hiddenAt),
  );
  const [hint, setHint] = useState(initialHint && !!q);
  const [first, setFirst] = useState(resume?.first ?? null);
  const [selected, select] = useState(null);
  const [saved, setSaved] = useState(null);
  const [error, setError] = useState(false);
  const statusRef = useRef(null);
  const title = q?.title ?? guided[plan.code][0];
  const next = recommend(plan.code, plan.level, records, null, plan.source);
  const other = next.choices
    .filter((x) => x.level <= (q?.level ?? 0) + 1)
    .find(
      (item) =>
        item.id !== q?.id &&
        (saved?.status === "혼자 완료" || item.level <= q?.level),
    );
  const retry = !!q && !other && saved?.status !== "혼자 완료";
  const follow = retry ? q : other;
  const result = (status, answer = null) => {
    stopSpeech();
    const record = {
      activity: plan.activity,
      outcome: plan.outcome,
      skill: plan.code,
      id: q?.id ?? "guided-" + plan.code,
      version: q?.version ?? 1,
      title,
      level: q?.level ?? null,
      assignedLevel: plan.level,
      source: plan.source,
      at: new Date().toISOString(),
      status,
      first: first ?? answer,
      answer,
      hint,
      reviewed,
      hiddenAt,
    };
    if (!store(record)) {
      setError(true);
      return false;
    }
    setSaved(record);
    setError(false);
    requestAnimationFrame(() => statusRef.current?.focus());
    return true;
  };
  React.useLayoutEffect(() => {
    suspend.current = () =>
      saved ||
      (!plan.activity && first === null && !hidden && hint === !!initialHint) ||
      result("다음에 계속", selected);
    return () => {
      suspend.current = null;
    };
  });
  function answer(i) {
    if (saved) return;
    if (first === null) setFirst(i);
    select(i);
    if (i === q.correct)
      result(
        hint || reviewed || first !== null ? "도움 후 완료" : "혼자 완료",
        i,
      );
    else
      requestAnimationFrame(() =>
        statusRef.current?.scrollIntoView({ block: "nearest" }),
      );
  }
  const miss = selected !== null && selected !== q?.correct;
  const label =
    plan.assigned && plan.assigned !== q?.level ? " · 별도 연습" : "";
  return (
    <div className="practice-body">
      {q && (
        <div className="practice-meta">
          <span>
            {plan.activity ? plan.source + " · " : ""}
            {q.area} · {stages[q.level]}
            {label}
          </span>
          {plan.choices.length > 1 && !saved && first === null && (
            <select
              aria-label="같은 기능의 다른 문제"
              value={q.id}
              onChange={(e) =>
                change(plan.choices.find((item) => item.id === e.target.value))
              }
            >
              {plan.choices.map((item) => (
                <option key={item.id} value={item.id}>
                  {stages[item.level]} · {item.title}
                </option>
              ))}
            </select>
          )}
        </div>
      )}
      <h2>{title}</h2>
      {q && !saved && (
        <button
          className="soft listen"
          onClick={() =>
            speak(
              memory && !hidden ? "그림과 차례를 기억해 주세요." : q.prompt,
              (ok) => setAudioError(!ok),
            )
          }
        >
          문제 듣기
        </button>
      )}
      {audioError && (
        <p role="status">이 기기에서 읽어 주기를 사용할 수 없어요.</p>
      )}
      {q ? (
        <>
          {hint && !saved && (
            <p className="practice-hint">{guidance[plan.code]}</p>
          )}
          <h3>
            {memory && !hidden ? "그림과 차례를 기억해 주세요." : q.prompt}
          </h3>
          {(!memory || !hidden) && (
            <div className="bg-art practice-board">{artwork[q.id].board}</div>
          )}
          {memory && !hidden ? (
            <button
              className="main"
              onClick={() => {
                stopSpeech();
                setHiddenAt(new Date().toISOString());
                setHidden(true);
              }}
            >
              그림을 봤어요
            </button>
          ) : (
            <div className="bg-art practice-options">
              {q.options.map((text, i) => (
                <button
                  key={i}
                  type="button"
                  className="picture-choice"
                  aria-pressed={selected === i}
                  disabled={!!saved}
                  onClick={() => answer(i)}
                >
                  <span className="picture-art">{artwork[q.id].art[i]}</span>
                  <span>{text}</span>
                </button>
              ))}
            </div>
          )}
          {!saved && (
            <>
              <div className="practice-buttons">
                {memory && hidden && (
                  <button
                    className="soft"
                    onClick={() => {
                      setReviewed(true);
                      setHidden(false);
                      select(null);
                    }}
                  >
                    그림 다시 보기
                  </button>
                )}
                <button
                  className="soft"
                  disabled={hint}
                  onClick={() => setHint(true)}
                >
                  {hint ? "도움말 사용 중" : "도움말 보기"}
                </button>
                <button onClick={() => result("건너뜀", selected)}>
                  건너뛰기
                </button>
              </div>
              <div ref={statusRef} role="status">
                {miss && (
                  <p className="practice-miss">다른 보기를 골라 보세요.</p>
                )}
                {!hint && miss && <p>{guidance[plan.code]}</p>}
              </div>
            </>
          )}
        </>
      ) : (
        <div className="guided-practice">
          <p>{guided[plan.code][1]}</p>
          <p>{guided[plan.code][2]}</p>
          {!saved && (
            <div className="practice-buttons">
              {["혼자 완료", "도움 후 완료", "다음에 계속", "건너뜀"].map(
                (status) => (
                  <button
                    key={status}
                    className="soft"
                    onClick={() => result(status)}
                  >
                    {status}
                  </button>
                ),
              )}
            </div>
          )}
        </div>
      )}
      {error && (
        <p role="alert">저장하지 못했습니다. 저장 공간을 확인해 주세요.</p>
      )}
      {saved && (
        <div
          className="practice-feedback"
          tabIndex={-1}
          ref={statusRef}
          role="status"
        >
          <strong>
            {q && selected === q.correct
              ? "맞았어요. " + q.feedback
              : saved.status + "로 기록했어요."}
          </strong>
          <p>
            {saved.status === "건너뜀"
              ? "건너뛴 활동은 나중에 다시 할 수 있어요."
              : saved.status === "다음에 계속"
                ? "이어서 할 수 있도록 저장했어요."
                : saved.status === "혼자 완료"
                  ? "혼자 해냈어요. 다른 장면에서도 해 볼까요?"
                  : "도움과 함께 해냈어요. 단서를 보며 한 번 더 해 볼까요?"}
          </p>
          <div className="practice-buttons">
            {upcoming && (
              <PracticeLink
                {...upcoming}
                action={"다음 활동 · " + skillNames[upcoming.code]}
              />
            )}
            {follow && saved.status !== "건너뜀" && (
              <button
                className="main"
                onClick={() =>
                  change({ ...follow, assist: saved.status !== "혼자 완료" })
                }
              >
                {retry ? "다시 풀기" : "다음 연습 · " + follow.title}
              </button>
            )}
            <button className="soft" onClick={close}>
              마치기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
