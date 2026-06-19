import { useBrasiliaTime } from "@/hooks/useBrasiliaTime";
import { caseData } from "@/data/case-helena";

export function StatusBar({ dark = false }: { dark?: boolean }) {
  const color = dark ? "text-white" : "text-white";
  const { time } = useBrasiliaTime();
  return (
    <div className={`flex items-center justify-between px-7 pt-3 pb-1 text-[13px] font-semibold ${color}`}>
      <span>{time}</span>
      <div className="flex items-center gap-1.5">
        <span className="text-[11px]">{caseData.device.carrier}</span>
        {/* signal */}
        <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor"><rect x="0" y="7" width="3" height="4" rx="0.5"/><rect x="4.5" y="5" width="3" height="6" rx="0.5"/><rect x="9" y="3" width="3" height="8" rx="0.5"/><rect x="13.5" y="0" width="3" height="11" rx="0.5" opacity="0.4"/></svg>
        {/* battery */}
        <div className="flex items-center">
          <div className="w-[24px] h-[12px] border border-white/60 rounded-[3px] relative p-[1px]">
            <div className="h-full rounded-[1px]" style={{ width: `${caseData.device.battery}%`, background: caseData.device.battery < 25 ? "var(--ios-red)" : "white" }} />
          </div>
          <div className="w-[2px] h-[5px] bg-white/60 rounded-r" />
        </div>
      </div>
    </div>
  );
}
