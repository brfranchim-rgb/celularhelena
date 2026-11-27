import { useState } from "react";
import { AppShell } from "../AppShell";
import { useCase } from "../CaseContext";

export function MailApp({ onBack }: { onBack: () => void }) {
  const caseData = useCase();
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  if (openIdx !== null) {
    const mail = caseData.mails[openIdx];
    return (
      <AppShell title="Caixa de Entrada" onBack={() => setOpenIdx(null)}>
        <div className="px-5 py-4">
          <h2 className="text-[20px] font-bold leading-tight">{mail.subject}</h2>
          <div className="mt-3 pb-3 border-b border-white/10">
            <div className="text-[13px]"><span className="opacity-60">De: </span>{mail.from}</div>
            <div className="text-[12px] opacity-60">{mail.time}</div>
          </div>
          <pre className="mt-4 text-[14.5px] leading-relaxed whitespace-pre-wrap font-sans">{mail.body}</pre>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell title="Mail" onBack={onBack}>
      <div className="px-5 pt-2 pb-3">
        <h1 className="text-[32px] font-bold">Caixa de Entrada</h1>
        <div className="text-[13px] opacity-60">{caseData.mails.length} mensagens · {caseData.mails.length} não lidas</div>
      </div>
      <div className="divide-y divide-white/5">
        {caseData.mails.map((m, i) => (
          <button key={i} onClick={() => setOpenIdx(i)} className="w-full text-left px-4 py-3 active:bg-white/5 flex gap-2">
            <div className="w-2 h-2 rounded-full mt-2 shrink-0" style={{ background: "var(--ios-blue)" }} />
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-baseline">
                <span className="font-semibold text-[15px] truncate">{m.from.split("<")[0].trim()}</span>
                <span className="text-[12px] opacity-60 ml-2 shrink-0">{m.time.split(" ")[0]}</span>
              </div>
              <div className="text-[14px] truncate">{m.subject}</div>
              <div className="text-[13px] opacity-60 line-clamp-2">{m.body.replace(/\n/g, " ")}</div>
            </div>
          </button>
        ))}
      </div>
    </AppShell>
  );
}
