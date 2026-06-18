import { useState } from "react";
import { PhoneFrame } from "./PhoneFrame";
import { LockScreen } from "./LockScreen";
import { HomeScreen, type AppId } from "./HomeScreen";
import { MessagesApp } from "./apps/MessagesApp";
import { PhoneApp } from "./apps/PhoneApp";
import { MailApp } from "./apps/MailApp";
import { PhotosApp } from "./apps/PhotosApp";
import { NotesApp } from "./apps/NotesApp";
import { SafariApp } from "./apps/SafariApp";
import { CalendarApp } from "./apps/CalendarApp";
import { VoiceMemosApp } from "./apps/VoiceMemosApp";
import { MapsApp } from "./apps/MapsApp";
import { caseData } from "@/data/case-helena";

export function Phone() {
  const [unlocked, setUnlocked] = useState(false);
  const [openApp, setOpenApp] = useState<AppId | null>(null);

  const back = () => setOpenApp(null);

  const badges: Partial<Record<AppId, number>> = {
    messages: caseData.notifications.filter((n) => n.app === "Mensagens").length,
    phone: caseData.notifications.filter((n) => n.app === "Telefone").length,
    mail: caseData.mails.length,
  };

  return (
    <PhoneFrame>
      {!unlocked ? (
        <LockScreen onUnlock={() => setUnlocked(true)} />
      ) : (
        <>
          <HomeScreen onOpen={setOpenApp} badges={badges} />
          {openApp === "messages" && <MessagesApp onBack={back} />}
          {openApp === "phone" && <PhoneApp onBack={back} />}
          {openApp === "mail" && <MailApp onBack={back} />}
          {openApp === "photos" && <PhotosApp onBack={back} />}
          {openApp === "notes" && <NotesApp onBack={back} />}
          {openApp === "safari" && <SafariApp onBack={back} />}
          {openApp === "calendar" && <CalendarApp onBack={back} />}
          {openApp === "voice" && <VoiceMemosApp onBack={back} />}
          {openApp === "maps" && <MapsApp onBack={back} />}
        </>
      )}
    </PhoneFrame>
  );
}
