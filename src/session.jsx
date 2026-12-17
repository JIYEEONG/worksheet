const storageKey = "carefor.complete.1";
const newSession = () => ({
  all: false,
  rows: {},
  levels: {},
  confirm: {},
  verdict: {},
  contexts: {},
  progress: null,
  events: [],
  started: null,
  revision: 0,
});
const loadSession = () => {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) || newSession();
  } catch {
    return newSession();
  }
};
const padNumber = (C) => String(C).padStart(2, "0");
const levelLabels = {
  A: "기초",
  B: "기본",
  C: "확장",
};
const timestamp = () => new Date().toISOString();
const timeOfDay = () => {
  let C = new Date().getHours();
  return C < 5 || C >= 21
    ? "다른 때"
    : C < 11
      ? "아침"
      : C < 17
        ? "낮"
        : "저녁";
};
export {
  storageKey,
  newSession,
  loadSession,
  padNumber,
  levelLabels,
  timestamp,
  timeOfDay,
};
