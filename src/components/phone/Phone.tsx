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
import { UberApp } from "./apps/UberApp";

import { CaseProvider } from "./CaseContext";
import type { CaseContent } from "@/lib/case-api";

export function Phone() {
  const [caseData, setCaseData] = useState<CaseContent | null>(null);
  const [openApp, setOpenApp] = useState<AppId | null>(null);

  const back = () => setOpenApp(null);

  const badges: Partial<Record<AppId, number>> = caseData
    ? {
        messages: caseData.messages.length,
        phone: caseData.calls.filter((c) => c.type === "missed").length,
        mail: caseData.mails.length,
      }
    : {};

  return (
    <PhoneFrame>
      {!caseData ? (
        <LockScreen onUnlock={setCaseData} />
      ) : (
        <CaseProvider value={caseData}>
          <HomeScreen onOpen={setOpenApp} badges={badges} />
          {openApp === "messages" && <MessagesApp onBack={back} />}
          {openApp === "phone" && <PhoneApp onBack={back} />}
          {openApp === "mail" && <MailApp onBack={back} />}
          {openApp === "photos" && <PhotosApp onBack={back} />}
          {openApp === "notes" && <NotesApp onBack={back} />}
          {openApp === "safari" && <SafariApp onBack={back} />}
          {openApp === "calendar" && <CalendarApp onBack={back} />}
          {openApp === "uber" && <UberApp onBack={back} />}
        </CaseProvider>
      )}
    </PhoneFrame>
  );
}
