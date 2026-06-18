import { ReactNode } from "react";

export function AppShell({ title, onBack, children, headerRight, bg = "var(--ios-bg)" }: { title: string; onBack: () => void; children: ReactNode; headerRight?: ReactNode; bg?: string }) {
  return (
    <div className="absolute inset-0 flex flex-col app-open text-[color:var(--ios-text)]" style={{ background: bg }}>
      <div className="px-4 pt-3 pb-2 flex items-center justify-between text-[13px] font-semibold">
        <span>20:47</span>
        <span className="text-[11px] opacity-70">{title}</span>
        <span className="text-[11px] opacity-70">📶 🔋</span>
      </div>
      <div className="px-3 pb-2 flex items-center justify-between">
        <button onClick={onBack} className="text-[color:var(--ios-blue)] text-[15px] flex items-center gap-0.5 -ml-1 px-2 py-1 active:opacity-60">
          <svg width="11" height="18" viewBox="0 0 11 18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 2 2 9 9 16"/></svg>
          Voltar
        </button>
        {headerRight}
      </div>
      <div className="flex-1 overflow-y-auto">{children}</div>
      <div className="pb-2">
        <div className="mx-auto w-[120px] h-[5px] rounded-full bg-white/40 mb-1" />
      </div>
    </div>
  );
}
