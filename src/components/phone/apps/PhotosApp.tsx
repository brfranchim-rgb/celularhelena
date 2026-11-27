import { useState } from "react";
import { AppShell } from "../AppShell";
import { useCase } from "../CaseContext";

export function PhotosApp({ onBack }: { onBack: () => void }) {
  const caseData = useCase();
  const [openId, setOpenId] = useState<string | null>(null);
  const photo = caseData.photos.find((p) => p.id === openId);

  if (photo) {
    return (
      <AppShell title="Fotos" onBack={() => setOpenId(null)} bg="#000">
        <div className="flex flex-col items-center justify-center min-h-full p-4">
          <img src={photo.image} alt={photo.caption} className="w-full rounded-xl" />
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
          <button key={p.id} onClick={() => setOpenId(p.id)} className="aspect-square active:opacity-70 overflow-hidden">
            <img src={p.image} alt={p.caption} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </AppShell>
  );
}
