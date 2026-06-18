import { useState } from "react";
import { AppShell } from "../AppShell";
import { caseData } from "@/data/case-helena";

export function MapsApp({ onBack }: { onBack: () => void }) {
  const [selected, setSelected] = useState<number | null>(0);
  const place = selected !== null ? caseData.maps[selected] : null;

  return (
    <AppShell title="Mapas" onBack={onBack} bg="#1c1c1e">
      <div className="relative h-[55%] overflow-hidden border-b border-white/10" style={{
        background: "linear-gradient(135deg, #2a3a2a 0%, #3a4a3a 40%, #2a2a3a 100%)",
        backgroundImage: `
          linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px),
          linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
          linear-gradient(135deg, #1f2e1f 0%, #25323a 100%)
        `,
        backgroundSize: "30px 30px, 30px 30px, 100% 100%",
      }}>
        {/* fake roads */}
        <svg className="absolute inset-0 w-full h-full opacity-40" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M 0 50 Q 30 30, 60 50 T 100 45" stroke="#888" strokeWidth="0.6" fill="none" />
          <path d="M 50 0 Q 40 40, 55 70 T 50 100" stroke="#888" strokeWidth="0.6" fill="none" />
          <path d="M 10 80 L 90 20" stroke="#888" strokeWidth="0.3" fill="none" />
        </svg>
        {caseData.maps.map((p, i) => (
          <button key={i} onClick={() => setSelected(i)} className="absolute -translate-x-1/2 -translate-y-full" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
            <div className="flex flex-col items-center">
              <div className={`w-7 h-7 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold text-white shadow-lg ${selected === i ? "scale-125" : ""} transition-transform`} style={{ background: p.color }}>
                {i + 1}
              </div>
              <div className="w-0 h-0 border-l-[5px] border-r-[5px] border-t-[8px] border-l-transparent border-r-transparent" style={{ borderTopColor: "white" }} />
            </div>
          </button>
        ))}
      </div>
      {place && (
        <div className="px-5 py-4">
          <div className="text-[11px] uppercase tracking-wider opacity-60">local #{(selected ?? 0) + 1}</div>
          <h2 className="text-[20px] font-bold mt-1">{place.name}</h2>
          <div className="text-[13px] opacity-70 mt-0.5">{place.address}</div>
          <div className="mt-3 text-[12px] opacity-60">Toque em outro pino para ver mais.</div>
        </div>
      )}
      <div className="px-4 pb-2">
        <div className="text-[11px] uppercase tracking-wider opacity-60 mb-1.5 px-1">Recentes da Helena</div>
        <div className="space-y-1">
          {caseData.maps.map((p, i) => (
            <button key={i} onClick={() => setSelected(i)} className="w-full text-left px-3 py-2 rounded-lg bg-[color:var(--ios-surface)] flex items-center gap-2">
              <span className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] text-white font-bold" style={{ background: p.color }}>{i + 1}</span>
              <span className="text-[13.5px]">{p.name}</span>
            </button>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
