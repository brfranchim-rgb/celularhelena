import { useState } from "react";
import { AppShell } from "../AppShell";
import { useCase } from "../CaseContext";

export function MessagesApp({ onBack }: { onBack: () => void }) {
  const caseData = useCase();
  const [openId, setOpenId] = useState<string | null>(null);
  const chat = caseData.messages.find((m) => m.id === openId);

  if (chat) {
    return (
      <AppShell title="Mensagens" onBack={() => setOpenId(null)} bg="var(--ios-bg)">
        <div className="px-4 pb-2 border-b border-white/10 sticky top-0 ios-blur z-10">
          <div className="text-center">
            <div className="w-12 h-12 rounded-full bg-[color:var(--ios-surface-2)] mx-auto flex items-center justify-center text-[20px] font-semibold">{chat.name[0]}</div>
            <div className="text-[13px] mt-1 font-semibold">{chat.name}</div>
            <div className="text-[11px] opacity-60">{chat.tag}</div>
          </div>
        </div>
        <div className="px-3 py-3 space-y-1.5">
          {chat.thread.map((m, i) => {
            const isMe = m.from === "me";
            const prev = chat.thread[i - 1];
            const showTime = !prev || prev.time !== m.time;
            return (
              <div key={i}>
                {showTime && <div className="text-center text-[10px] opacity-50 my-2">{m.time}</div>}
                <div className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[78%] px-3 py-2 rounded-2xl text-[14.5px] leading-snug ${isMe ? "rounded-br-md text-white" : "rounded-bl-md text-white"}`} style={{ background: isMe ? "var(--ios-blue)" : "var(--ios-surface-2)" }}>
                    {m.text}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell title="Mensagens" onBack={onBack}>
      <div className="px-5 pt-2 pb-3">
        <h1 className="text-[32px] font-bold">Mensagens</h1>
      </div>
      <div className="divide-y divide-white/5">
        {caseData.messages.map((m) => {
          const last = m.thread[m.thread.length - 1];
          return (
            <button key={m.id} onClick={() => setOpenId(m.id)} className="w-full flex items-center gap-3 px-4 py-3 active:bg-white/5 text-left">
              <div className="w-12 h-12 rounded-full bg-[color:var(--ios-surface-2)] flex items-center justify-center text-[18px] font-semibold shrink-0">{m.name[0]}</div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline">
                  <span className="font-semibold text-[15px] truncate">{m.name}</span>
                  <span className="text-[12px] opacity-60 ml-2 shrink-0">{last.time.split(" ")[0]}</span>
                </div>
                <div className="text-[13px] opacity-70 truncate">{last.text}</div>
              </div>
            </button>
          );
        })}
      </div>
    </AppShell>
  );
}
