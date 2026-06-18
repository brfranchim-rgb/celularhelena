import { createFileRoute } from "@tanstack/react-router";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import { Phone } from "@/components/phone/Phone";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Caso 33 — Celular de Helena Gomes · Ordem 42" },
      { name: "description", content: "Desbloqueie o celular da Helena Gomes e investigue as pistas. Caso interativo da Ordem 42." },
      { property: "og:title", content: "Caso 33 — Celular de Helena Gomes" },
      { property: "og:description", content: "Mensagens, ligações, e-mails e notas. Encontre o assassino." },
    ],
  }),
  component: Index,
});

function Index() {
  return <Phone />;
}
