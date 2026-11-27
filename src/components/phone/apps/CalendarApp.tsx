import { AppShell } from "../AppShell";
import { useCase } from "../CaseContext";

export function CalendarApp({ onBack }: { onBack: () => void }) {
  const caseData = useCase();
  return (
    <AppShell title="Calendário" onBack={onBack} bg="#1c1c1e">
      <div className="px-5 pt-2 pb-3">
        <h1 className="text-[32px] font-bold">Maio 2025</h1>
        <div className="text-[13px] opacity-60">próximos compromissos</div>
      </div>
      <div className="px-4 space-y-2 pb-4">
        {caseData.calendar.map((e, i) => (
          <div key={i} className="bg-[color:var(--ios-surface)] rounded-xl p-3 flex gap-3 items-stretch">
            <div className="w-1 rounded-full shrink-0" style={{ background: e.color }} />
            <div className="flex-1">
              <div className="font-semibold text-[15px]">{e.title}</div>
              <div className="text-[12px] opacity-70">{e.date} · {e.time}</div>
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
