"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type { DiagnosticSession } from "@/types/diagnostic";

type DiagnosticContextValue = {
  session: DiagnosticSession | null;
  saveSession: (session: DiagnosticSession) => void;
  clearSession: () => void;
};

const DiagnosticContext = createContext<DiagnosticContextValue | null>(null);

export function DiagnosticProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<DiagnosticSession | null>(null);
  const saveSession = useCallback((nextSession: DiagnosticSession) => {
    setSession(nextSession);
  }, []);
  const clearSession = useCallback(() => setSession(null), []);
  const value = useMemo(
    () => ({ session, saveSession, clearSession }),
    [clearSession, saveSession, session],
  );

  return (
    <DiagnosticContext.Provider value={value}>{children}</DiagnosticContext.Provider>
  );
}

export function useDiagnosticSession() {
  const context = useContext(DiagnosticContext);

  if (!context) {
    throw new Error("useDiagnosticSession doit être utilisé dans DiagnosticProvider.");
  }

  return context;
}
