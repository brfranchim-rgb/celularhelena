import { ReactNode } from "react";
import { StatusBar } from "./StatusBar";

export function AppShell({ title, onBack, children, headerRight, bg = "var(--ios-bg)" }: { title: string; onBack: () => void; children: ReactNode; headerRight?: ReactNode; bg?: string }) {
  return (
    <div className="absolute inset-0 flex flex-col app-open text-[color:var(--ios-text)]" style={{ background: bg }}>
      <StatusBar />
      <div className="px-3 pt-1 pb-2 flex items-center justify-between gap-2">
        <button onClick={onBack} className="text-[color:var(--ios-blue)] text-[15px] flex items-center gap-0.5 -ml-1 px-2 py-2 active:opacity-60 shrink-0">
          <svg width="11" height="18" viewBox="0 0 11 18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 2 2 9 9 16"/></svg>
          Voltar
        </button>
        <span className="text-[15px] font-semibold truncate text-center flex-1 min-w-0">{title}</span>
        <div className="shrink-0 min-w-[60px] flex justify-end">{headerRight}</div>
      </div>
      <div className="flex-1 overflow-y-auto overscroll-contain">{children}</div>
      <div className="pb-2 pt-1">
        <div className="mx-auto w-[120px] h-[5px] rounded-full bg-white/40" />
      </div>
    </div>
  );
}
