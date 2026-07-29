"use client";

import type { Route } from "next";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";

import { DiagnosticAnalysis } from "@/components/diagnostic/diagnostic-analysis";
import { DiagnosticQuestionnaire } from "@/components/questionnaire/diagnostic-questionnaire";
import { useDiagnosticSession } from "@/components/diagnostic/diagnostic-provider";
import type { DiagnosticSubmissionPayload } from "@/lib/questionnaire/submission";
import type { DiagnosticEngineResult } from "@/types/diagnostic";

export function DiagnosticStart() {
  const router = useRouter();
  const { saveSession } = useDiagnosticSession();
  const [payload, setPayload] = useState<DiagnosticSubmissionPayload | null>(null);

  const handleAnalysisComplete = useCallback(
    (completedPayload: DiagnosticSubmissionPayload, result: DiagnosticEngineResult) => {
      saveSession({
        answers: completedPayload.answers,
        analysis: result.analysis,
        report: result.report,
      });
      router.push("/diagnostic/resultat" as Route);
    },
    [router, saveSession],
  );

  if (payload) {
    return <DiagnosticAnalysis payload={payload} onComplete={handleAnalysisComplete} />;
  }

  return <DiagnosticQuestionnaire onComplete={setPayload} />;
}
