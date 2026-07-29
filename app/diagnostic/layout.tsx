import type { ReactNode } from "react";

import { DiagnosticProvider } from "@/components/diagnostic/diagnostic-provider";

export default function DiagnosticLayout({ children }: { children: ReactNode }) {
  return <DiagnosticProvider>{children}</DiagnosticProvider>;
}
