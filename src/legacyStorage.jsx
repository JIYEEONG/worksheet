const legacyKey = "nori-93-demo-1";
const enableLocalSync = window.__LOCAL_NORI__ === true;
const NC = (C) => legacyKey + ".active." + C + ".C1";
function loadAttempt(C) {
  try {
    const I = JSON.parse(localStorage.getItem(NC(C)));
    return I &&
      I.person === C &&
      I.cycle === "C1" &&
      I.version === "09.3" &&
      Array.isArray(I.events) &&
      I.sid
      ? I
      : null;
  } catch {
    return null;
  }
}
function saveAttempt(C) {
  const I = loadAttempt(C.person);
  if (
    I &&
    (I.sid !== C.sid ||
      I.events.length > C.events.length ||
      JSON.stringify(I.events) !==
        JSON.stringify(C.events.slice(0, I.events.length)))
  )
    throw Error("CONFLICT");
  localStorage.setItem(NC(C.person), JSON.stringify(C));
}
function clearLegacy() {
  for (const C of Object.keys(localStorage))
    (C === legacyKey || C.startsWith(legacyKey + ".")) &&
      localStorage.removeItem(C);
}
const UC = (C) => legacyKey + ".ack." + C;
function y2(C) {
  if (!enableLocalSync || !(C != null && C.sid)) return false;
  try {
    return Number(localStorage.getItem(UC(C.sid)) || 0) !== C.events.length;
  } catch {
    return true;
  }
}
let syncing = false;
async function syncEvents() {
  var C;
  if (!(!enableLocalSync || syncing)) {
    syncing = true;
    try {
      const I = JSON.parse(localStorage.getItem(legacyKey) || "{}");
      for (const w of ["A017", "B034", "C052"]) {
        const M = [
          ...(((C = I[w]) == null ? void 0 : C.logs) || []),
          loadAttempt(w),
        ];
        for (const G of M) {
          if (!y2(G)) continue;
          const h = Number(localStorage.getItem(UC(G.sid)) || 0),
            a = {
              person: w,
              cycle: "C1",
              sid: G.sid,
              events: G.events.slice(h, h + 100),
            },
            b = await fetch("/events", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(a),
              signal: AbortSignal.timeout(4e3),
            });
          if (!b.ok) {
            b.status === 409 &&
              localStorage.setItem(legacyKey + ".conflict." + G.sid, "1");
            continue;
          }
          const e = await b.json();
          Number.isInteger(e.ack) &&
            e.ack > h &&
            e.ack <= G.events.length &&
            localStorage.setItem(UC(G.sid), String(e.ack));
        }
      }
    } catch {
    } finally {
      syncing = false;
    }
  }
}
enableLocalSync &&
  (syncEvents(),
  setInterval(syncEvents, 1400),
  window.addEventListener("online", syncEvents));
function Bw(C, I, w) {
  if (!["voice", "regions", "gaze"].includes(I)) throw Error("unknown channel");
  return {
    ...C,
    [I]: {
      enabled: !!w,
      summary: {},
      updated: Date.now(),
    },
  };
}
function rb(C, I, w) {
  const M = C[I];
  return !(M != null && M.enabled) ||
    !["voice", "regions", "gaze"].includes(I) ||
    !Number.isInteger(w) ||
    w < 1 ||
    w > 4
    ? C
    : {
        ...C,
        [I]: {
          ...M,
          summary: {
            ...M.summary,
            [w]: (M.summary[w] || 0) + 1,
          },
        },
      };
}
export {
  legacyKey,
  enableLocalSync,
  NC,
  loadAttempt,
  saveAttempt,
  clearLegacy,
  y2,
  syncEvents,
  Bw,
  rb,
};
