import { AppShell } from "../AppShell";
import { useCase } from "../CaseContext";

export function SafariApp({ onBack }: { onBack: () => void }) {
  const caseData = useCase();
  return (
    <AppShell title="Safari" onBack={onBack} bg="#1c1c1e">
      <div className="px-5 pt-2 pb-3">
        <h1 className="text-[32px] font-bold">Histórico</h1>
        <div className="text-[13px] opacity-60">últimos 5 dias</div>
      </div>
      <div className="divide-y divide-white/5">
        {caseData.browserHistory.map((h, i) => {
          const url = "url" in h ? (h as { url: string }).url : null;
          const host = url ? new URL(url).hostname : "google.com";
          const content = (
            <>
              <div className="text-[14.5px] leading-snug">{url ? "🔗" : "🔍"} {h.title}</div>
              <div className="text-[12px] opacity-60 mt-0.5">{h.time} · {host}</div>
            </>
          );
          return url ? (
            <a key={i} href={url} target="_blank" rel="noreferrer" className="block px-4 py-3 active:bg-white/5 text-[color:var(--ios-blue)]">
              {content}
            </a>
          ) : (
            <div key={i} className="px-4 py-3 active:bg-white/5">{content}</div>
          );
        })}
      </div>

    </AppShell>
  );
}
