import React from "react";

import { XIcon } from "./icons.jsx";
const ProgressRing = ({ num, max }) => (
  <div
    className="nrRing"
    style={{
      "--frac": (num / max) * 360 + "deg",
    }}
  >
    <div>
      <strong>{num}</strong>
      <span>
        {"/ "}
        {max}
      </span>
    </div>
  </div>
);
let audioContext;
function playTone(C = true) {
  try {
    if (
      ((audioContext =
        audioContext ||
        new (window.AudioContext || window.webkitAudioContext)()),
      audioContext.resume().catch(() => {}),
      C)
    )
      for (const I of [740, 1480]) {
        const w = audioContext.createGain(),
          M = audioContext.createOscillator();
        ((M.type = "sine"),
          (M.frequency.value = I),
          w.gain.setValueAtTime(
            I === 740 ? 0.15 : 0.035,
            audioContext.currentTime,
          ),
          w.gain.exponentialRampToValueAtTime(
            1e-4,
            audioContext.currentTime + 0.85,
          ),
          M.connect(w),
          w.connect(audioContext.destination),
          M.start(),
          M.stop(audioContext.currentTime + 0.9));
      }
    return true;
  } catch {
    return false;
  }
}
const stopSpeech = () => {
  var C;
  return (C = window.speechSynthesis) == null ? void 0 : C.cancel();
};
function speak(C, I) {
  if ((stopSpeech(), !window.speechSynthesis)) {
    I(false);
    return;
  }
  const w = new SpeechSynthesisUtterance(C);
  ((w.lang = "ko-KR"),
    (w.rate = 0.84),
    (w.onend = () => I(true)),
    (w.onerror = () => I(false)),
    window.speechSynthesis.speak(w));
}
export function IconButton({ icon: Icon, label, ...props }) {
  return (
    <button
      type="button"
      {...props}
      aria-label={label}
      title={label}
      className={"icon-button " + (props.className ?? "")}
    >
      <Icon aria-hidden="true" weight="bold" />
    </button>
  );
}
export function CloseButton({ onClick }) {
  return <IconButton icon={XIcon} label="닫기" onClick={onClick} />;
}
function Modal({ title, close, children }) {
  const M = React.useRef(null);
  return (
    React.useEffect(() => {
      const G = M.current;
      return (G.showModal(), () => G.close());
    }, []),
    (
      <dialog
        className="nrModal"
        aria-label={title}
        ref={M}
        onCancel={(G) => {
          (G.preventDefault(), close());
        }}
      >
        <header>
          <h2>{title}</h2>
          <CloseButton onClick={close} />
        </header>
        {children}
      </dialog>
    )
  );
}
function ProgressBar({ n: item, max }) {
  return (
    <div className="nrMeter">
      <span
        style={{
          width: Math.min(100, (100 * item) / max) + "%",
        }}
      />
    </div>
  );
}
const dayLabel = (C) => (C.day === 1 ? "첫날" : "다른 날");
export {
  ProgressRing,
  audioContext,
  playTone,
  stopSpeech,
  speak,
  Modal,
  ProgressBar,
  dayLabel,
};
