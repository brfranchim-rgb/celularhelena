import { useState } from "react";
import { caseData } from "@/data/case-helena";
import { StatusBar } from "./StatusBar";

export function LockScreen({ onUnlock }: { onUnlock: () => void }) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const push = (d: string) => {
    if (pin.length >= 4) return;
    const next = pin + d;
    setPin(next);
    setError(false);
    if (next.length === 4) {
      setTimeout(() => {
        if (next === caseData.unlock.pin) {
          onUnlock();
        } else {
          setError(true);
          setAttempts((a) => a + 1);
          setTimeout(() => setPin(""), 600);
        }
      }, 150);
    }
  };

  const del = () => setPin((p) => p.slice(0, -1));

  return (
    <div className="absolute inset-0 flex flex-col text-white">
      <StatusBar />

      <div className="flex-1 flex flex-col items-center px-6 pt-8">
        {/* Lock icon + date/time */}
        <div className="text-center mb-4">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mx-auto opacity-80"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/></svg>
        </div>
        <div className="text-[15px] opacity-80">{caseData.device.date}</div>
        <div className="text-[78px] font-light tracking-tight leading-none mt-1">{caseData.device.timeOnLock}</div>

        {/* Notifications preview */}
        <div className="w-full mt-6 space-y-2 max-h-[180px] overflow-y-auto">
          {caseData.notifications.map((n, i) => (
            <div key={i} className="ios-blur rounded-2xl px-3.5 py-2.5 text-left">
              <div className="flex justify-between items-center text-[11px] opacity-70">
                <span className="font-semibold uppercase tracking-wide">{n.app}</span>
                <span>{n.time}</span>
              </div>
              <div className="text-[14px] font-semibold mt-0.5">{n.from}</div>
              <div className="text-[13px] opacity-90 truncate">{n.preview}</div>
            </div>
          ))}
        </div>

        <div className="flex-1" />

        {/* PIN dots */}
        <div className={`mb-3 ${error ? "shake" : ""}`}>
          <div className="text-[13px] opacity-70 text-center mb-3">
            {error ? <span style={{ color: "var(--ios-red)" }}>Código incorreto · tentativa {attempts}</span> : "Digite o código"}
          </div>
          <div className="flex gap-4 justify-center">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="w-[14px] h-[14px] rounded-full border border-white/70" style={{ background: pin.length > i ? "white" : "transparent" }} />
            ))}
          </div>
        </div>

        {/* Keypad */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
            <button key={n} onClick={() => push(String(n))} className="w-[72px] h-[72px] rounded-full ios-blur text-[32px] font-light active:bg-white/30 transition-colors">
              {n}
            </button>
          ))}
          <div />
          <button onClick={() => push("0")} className="w-[72px] h-[72px] rounded-full ios-blur text-[32px] font-light active:bg-white/30 transition-colors">0</button>
          <button onClick={del} className="w-[72px] h-[72px] flex items-center justify-center text-[14px] opacity-80 active:opacity-100">
            {pin.length > 0 ? "Apagar" : ""}
          </button>
        </div>

        <div className="text-[11px] opacity-50 pb-4">dica: {caseData.unlock.hint}</div>
      </div>
    </div>
  );
}
