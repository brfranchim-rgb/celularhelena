import { useState } from "react";
import { unlockPhone, type CaseContent } from "@/lib/case-api";
import { useBrasiliaTime } from "@/hooks/useBrasiliaTime";
import { StatusBar } from "./StatusBar";

export function LockScreen({ onUnlock }: { onUnlock: (content: CaseContent) => void }) {
  const { time, date } = useBrasiliaTime();
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [checking, setChecking] = useState(false);

  const push = (d: string) => {
    if (checking || pin.length >= 4) return;
    const next = pin + d;
    setPin(next);
    setError(false);
    if (next.length === 4) {
      setChecking(true);
      // O código é conferido no servidor — ele não existe no navegador.
      unlockPhone({ data: { pin: next } })
        .then((res) => {
          if (res.ok) {
            onUnlock(res.content);
          } else {
            setError(true);
            setAttempts((a) => a + 1);
            setTimeout(() => setPin(""), 600);
          }
        })
        .catch(() => {
          setError(true);
          setTimeout(() => setPin(""), 600);
        })
        .finally(() => setChecking(false));
    }
  };

  const del = () => { if (!checking) setPin((p) => p.slice(0, -1)); };

  return (
    <div className="absolute inset-0 flex flex-col text-white">
      <StatusBar />

      <div className="flex-1 flex flex-col items-center px-6 pt-4 min-h-0">
        {/* Lock icon */}
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="opacity-90 mb-2 shrink-0">
          <path d="M12 2a5 5 0 00-5 5v3H6a2 2 0 00-2 2v9a2 2 0 002 2h12a2 2 0 002-2v-9a2 2 0 00-2-2h-1V7a5 5 0 00-5-5zm-3 8V7a3 3 0 016 0v3H9z"/>
        </svg>

        {/* Date + time */}
        <div className="text-[15px] font-medium opacity-95 shrink-0">{date}</div>
        <div className="text-[76px] sm:text-[88px] font-thin tracking-[-0.04em] leading-[0.95] mt-1 shrink-0" style={{ fontWeight: 200 }}>
          {time}
        </div>

        <div className="flex-1 min-h-[12px]" />

        {/* PIN dots */}
        <div className={`mb-4 shrink-0 ${error ? "shake" : ""}`}>
          <div className="text-[13px] opacity-85 text-center mb-3 font-medium">
            {error ? <span style={{ color: "var(--ios-red)" }}>Código incorreto · tentativa {attempts}</span> : "Digite o código"}
          </div>
          <div className="flex gap-4 justify-center">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="w-[13px] h-[13px] rounded-full border border-white/70" style={{ background: pin.length > i ? "white" : "transparent" }} />
            ))}
          </div>
        </div>

        {/* Keypad */}
        <div className="grid grid-cols-3 gap-x-6 gap-y-3 mb-4 shrink-0">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
            <button key={n} onClick={() => push(String(n))} className="w-[68px] h-[68px] rounded-full ios-blur text-[30px] font-light active:bg-white/30 transition-colors">
              {n}
            </button>
          ))}
          <div />
          <button onClick={() => push("0")} className="w-[68px] h-[68px] rounded-full ios-blur text-[30px] font-light active:bg-white/30 transition-colors">0</button>
          <button onClick={del} className="w-[68px] h-[68px] flex items-center justify-center text-[14px] opacity-80 active:opacity-100">
            {pin.length > 0 ? "Apagar" : ""}
          </button>
        </div>

        <div className="text-[11px] opacity-50 pb-3 shrink-0" style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}></div>
      </div>
    </div>
  );
}
