import { createServerFn } from "@tanstack/react-start";

// Função que roda SOMENTE no servidor (Vercel). O navegador só recebe o
// conteúdo do caso se o código digitado estiver certo.
export const unlockPhone = createServerFn({ method: "POST" })
  .inputValidator((data: { pin: string }) => {
    const pin = typeof data?.pin === "string" ? data.pin : "";
    return { pin: pin.slice(0, 8) };
  })
  .handler(async ({ data }) => {
    const { caseData } = await import("@/data/case-helena");

    if (data.pin !== caseData.unlock.pin) {
      // Pequena espera em cada erro: deixa testar todas as combinações bem mais lento.
      await new Promise((r) => setTimeout(r, 700));
      return { ok: false as const };
    }

    // Nunca devolve o código nem a dica para o navegador.
    const { unlock: _unlock, ...content } = caseData;
    return { ok: true as const, content: JSON.parse(JSON.stringify(content)) as CaseContent };
  });

type FullCase = typeof import("@/data/case-helena").caseData;
export type CaseContent = Omit<FullCase, "unlock">;
