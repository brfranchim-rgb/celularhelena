import { AppShell } from "../AppShell";
import { useCase } from "../CaseContext";

export function PhoneApp({ onBack }: { onBack: () => void }) {
  const caseData = useCase();
  return (
    <AppShell title="Telefone" onBack={onBack}>
      <div className="px-5 pt-2 pb-3">
        <h1 className="text-[32px] font-bold">Recentes</h1>
      </div>
      <div className="divide-y divide-white/5">
        {caseData.calls.map((c, i) => {
          const isMissed = c.type === "missed";
          const arrow = c.type === "outgoing" ? "↗" : c.type === "incoming" ? "↙" : "✕";
          return (
            <div key={i} className="flex items-center gap-3 px-4 py-3">
              <div className="flex-1 min-w-0">
                <div className={`font-semibold text-[15px] truncate ${isMissed ? "text-[color:var(--ios-red)]" : ""}`}>
                  {c.name} {c.count ? <span className="opacity-70">({c.count})</span> : null}
                </div>
                <div className="text-[12px] opacity-60 flex items-center gap-1.5">
                  <span>{arrow}</span>
                  <span>{c.type === "missed" ? "Perdida" : c.type === "outgoing" ? "Saída" : "Recebida"}</span>
                  {c.duration && <span>· {c.duration}</span>}
                </div>
              </div>
              <div className="text-[13px] opacity-60">{c.time}</div>
              <div className="w-7 h-7 rounded-full border border-[color:var(--ios-blue)] flex items-center justify-center text-[color:var(--ios-blue)] text-[12px]">i</div>
            </div>
          );
        })}
      </div>
    </AppShell>
  );
}
