import { useState } from "react";
import { AppShell } from "../AppShell";
import { caseData } from "@/data/case-helena";

export function VoiceMemosApp({ onBack }: { onBack: () => void }) {
  const [playing, setPlaying] = useState<number | null>(null);

  return (
    <AppShell title="Gravador" onBack={onBack} bg="#1c1c1e">
      <div className="px-5 pt-2 pb-3">
        <h1 className="text-[32px] font-bold">Todas as gravações</h1>
      </div>
      <div className="divide-y divide-white/5">
        {caseData.voiceMemos.map((v, i) => (
          <div key={i}>
            <button onClick={() => setPlaying(playing === i ? null : i)} className="w-full flex items-center gap-3 px-4 py-3 active:bg-white/5 text-left">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-[18px]" style={{ background: "var(--ios-red)" }}>
                {playing === i ? "⏸" : "▶"}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-[15px] truncate">{v.title}</div>
                <div className="text-[12px] opacity-60">{v.time} · {v.duration}</div>
              </div>
            </button>
            {playing === i && (
              <div className="px-5 pb-4 -mt-1">
                <div className="bg-[color:var(--ios-surface)] rounded-xl p-3 text-[13.5px] leading-relaxed italic opacity-90">
                  "{v.transcript}"
                </div>
                <div className="mt-2 h-1 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full w-1/3 animate-pulse" style={{ background: "var(--ios-red)" }} />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </AppShell>
  );
}
