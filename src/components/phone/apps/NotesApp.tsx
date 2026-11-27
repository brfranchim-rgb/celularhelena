import { useState } from "react";
import { AppShell } from "../AppShell";
import { useCase } from "../CaseContext";

export function NotesApp({ onBack }: { onBack: () => void }) {
  const caseData = useCase();
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  if (openIdx !== null) {
    const n = caseData.notes[openIdx];
    return (
      <AppShell title="Notas" onBack={() => setOpenIdx(null)} bg="#1c1c1e">
        <div className="px-5 py-4">
          <div className="text-[12px] opacity-60">{n.time}</div>
          <h2 className="text-[22px] font-bold mt-1">{n.title}</h2>
          <pre className="mt-3 text-[15px] leading-relaxed whitespace-pre-wrap font-sans">{n.body}</pre>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell title="Notas" onBack={onBack} bg="#1c1c1e">
      <div className="px-5 pt-2 pb-3">
        <h1 className="text-[32px] font-bold">Notas</h1>
        <div className="text-[13px] opacity-60">{caseData.notes.length} notas</div>
      </div>
      <div className="divide-y divide-white/5">
        {caseData.notes.map((n, i) => (
          <button key={i} onClick={() => setOpenIdx(i)} className="w-full text-left px-4 py-3 active:bg-white/5">
            <div className="font-semibold text-[15px]">{n.title}</div>
            <div className="text-[12px] opacity-60 mt-0.5">
              <span>{n.time}</span> <span className="ml-1">{n.body.split("\n")[0].slice(0, 50)}</span>
            </div>
          </button>
        ))}
      </div>
    </AppShell>
  );
}
