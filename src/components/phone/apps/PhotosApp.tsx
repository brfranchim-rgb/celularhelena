import { useState } from "react";
import { AppShell } from "../AppShell";
import { caseData } from "@/data/case-helena";

export function PhotosApp({ onBack }: { onBack: () => void }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const photo = caseData.photos.find((p) => p.id === openId);

  if (photo) {
    return (
      <AppShell title="Fotos" onBack={() => setOpenId(null)} bg="#000">
        <div className="flex flex-col items-center justify-center min-h-full p-6">
          <div className="w-full aspect-square rounded-2xl flex items-center justify-center text-[120px]" style={{ background: photo.color }}>
            {photo.emoji}
          </div>
          <div className="text-center mt-4 text-[14px] opacity-90">{photo.caption}</div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell title="Fotos" onBack={onBack} bg="#000">
      <div className="px-3 pt-2 pb-3">
        <h1 className="text-[28px] font-bold px-2">Recentes</h1>
        <div className="text-[12px] opacity-60 px-2">{caseData.photos.length} itens</div>
      </div>
      <div className="grid grid-cols-3 gap-0.5 px-0.5">
        {caseData.photos.map((p) => (
          <button key={p.id} onClick={() => setOpenId(p.id)} className="aspect-square flex items-center justify-center text-[40px] active:opacity-70" style={{ background: p.color }}>
            {p.emoji}
          </button>
        ))}
      </div>
    </AppShell>
  );
}
