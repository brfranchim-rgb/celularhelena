import { AppShell } from "../AppShell";
import { useCase } from "../CaseContext";

export function UberApp({ onBack }: { onBack: () => void }) {
  const caseData = useCase();
  return (
    <AppShell title="Uber" onBack={onBack} bg="#000">
      <div className="px-5 pt-2 pb-3">
        <h1 className="text-[32px] font-bold">Suas viagens</h1>
        <div className="text-[13px] opacity-60">{caseData.uber.length} viagens recentes</div>
      </div>
      <div className="px-4 space-y-2 pb-4">
        {caseData.uber.map((t, i) => (
          <div key={i} className="bg-[color:var(--ios-surface)] rounded-xl p-3">
            <div className="flex justify-between items-baseline">
              <span className="text-[12px] opacity-60">{t.date}</span>
              <span className="text-[14px] font-semibold">{t.price}</span>
            </div>
            <div className="mt-2 space-y-1">
              <div className="flex gap-2 items-start text-[14px]">
                <span className="mt-1 w-2 h-2 rounded-sm bg-white shrink-0" />
                <span className="leading-snug">{t.from}</span>
              </div>
              <div className="flex gap-2 items-start text-[14px]">
                <span className="mt-1 w-2 h-2 rounded-full bg-[color:var(--ios-green)] shrink-0" />
                <span className="leading-snug">{t.to}</span>
              </div>
            </div>
            <div className="text-[12px] opacity-60 mt-2">{t.driver}</div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
