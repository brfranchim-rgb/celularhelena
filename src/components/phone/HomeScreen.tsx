import { StatusBar } from "./StatusBar";

export type AppId = "messages" | "phone" | "mail" | "photos" | "notes" | "safari" | "calendar" | "voice" | "maps";

const APPS: { id: AppId; name: string; icon: string; bg: string }[] = [
  { id: "messages", name: "Mensagens", icon: "💬", bg: "linear-gradient(180deg,#5bdc5a,#3aae3a)" },
  { id: "phone", name: "Telefone", icon: "📞", bg: "linear-gradient(180deg,#5bdc5a,#28a428)" },
  { id: "mail", name: "Mail", icon: "✉️", bg: "linear-gradient(180deg,#4fa3ff,#1166e0)" },
  { id: "safari", name: "Safari", icon: "🧭", bg: "linear-gradient(180deg,#e8e8e8,#bdbdbd)" },
  { id: "photos", name: "Fotos", icon: "🌸", bg: "linear-gradient(135deg,#ffd166,#ff6a88,#a855f7,#3b82f6)" },
  { id: "notes", name: "Notas", icon: "📒", bg: "linear-gradient(180deg,#fff3a0,#f0c94a)" },
  { id: "calendar", name: "Calendário", icon: "📅", bg: "linear-gradient(180deg,#fff,#eaeaea)" },
  { id: "voice", name: "Gravador", icon: "🎙️", bg: "linear-gradient(180deg,#2a2a2a,#000)" },
  { id: "maps", name: "Mapas", icon: "🗺️", bg: "linear-gradient(180deg,#a3d977,#4d9b3a)" },
];

export function HomeScreen({ onOpen, badges }: { onOpen: (id: AppId) => void; badges?: Partial<Record<AppId, number>> }) {
  return (
    <div className="absolute inset-0 flex flex-col text-white">
      <StatusBar />
      <div className="flex-1 px-4 pt-6 grid grid-cols-4 gap-x-2 gap-y-6 content-start">
        {APPS.map((app) => (
          <button key={app.id} onClick={() => onOpen(app.id)} className="flex flex-col items-center gap-1.5 active:scale-95 transition-transform relative min-w-0">
            <div className="app-icon relative" style={{ background: app.bg }}>
              <span style={{ filter: app.id === "voice" ? "grayscale(0)" : "none" }}>{app.icon}</span>
              {badges?.[app.id] ? (
                <span className="absolute -top-1 -right-1 min-w-[20px] h-[20px] rounded-full flex items-center justify-center text-[11px] font-semibold text-white px-1.5" style={{ background: "var(--ios-red)" }}>
                  {badges[app.id]}
                </span>
              ) : null}
            </div>
            <span className="text-[11px] font-medium drop-shadow text-center leading-tight truncate w-full">{app.name}</span>
          </button>
        ))}
      </div>
      {/* Dock area + home indicator */}
      <div className="pb-2 pt-2" style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}>
        <div className="mx-auto w-[120px] h-[5px] rounded-full bg-white/70" />
      </div>
    </div>
  );
}
