import { createContext, useContext } from "react";
import type { CaseContent } from "@/lib/case-api";

// Conteúdo do caso, entregue pelo servidor depois do desbloqueio.
const CaseContext = createContext<CaseContent | null>(null);

export const CaseProvider = CaseContext.Provider;

export function useCase(): CaseContent {
  const c = useContext(CaseContext);
  if (!c) throw new Error("useCase() usado antes do desbloqueio");
  return c;
}
