import { AppShell } from "../AppShell";
import { caseData } from "@/data/case-helena";

export function SafariApp({ onBack }: { onBack: () => void }) {
  return (
    <AppShell title="Safari" onBack={onBack} bg="#1c1c1e">
      <div className="px-5 pt-2 pb-3">
        <h1 className="text-[32px] font-bold">Histórico</h1>
        <div className="text-[13px] opacity-60">últimos 5 dias</div>
      </div>
      <div className="divide-y divide-white/5">
        {caseData.browserHistory.map((h, i) => (
          <div key={i} className="px-4 py-3 active:bg-white/5">
            <div className="text-[14.5px] leading-snug">🔍 {h.title}</div>
            <div className="text-[12px] opacity-60 mt-0.5">{h.time} · google.com</div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
