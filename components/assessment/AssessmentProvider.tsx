"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { AssessmentInput } from "@/lib/validation";
import { AssessmentModal } from "./AssessmentModal";

type Prefill = Partial<AssessmentInput>;

interface Ctx {
  openAssessment: (prefill?: Prefill) => void;
}

const AssessmentContext = createContext<Ctx | null>(null);

export function AssessmentProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [prefill, setPrefill] = useState<Prefill>({});
  const [session, setSession] = useState(0);

  const openAssessment = useCallback((p: Prefill = {}) => {
    setPrefill(p);
    setSession((s) => s + 1); // remount form with fresh state
    setOpen(true);
  }, []);

  const value = useMemo(() => ({ openAssessment }), [openAssessment]);

  return (
    <AssessmentContext.Provider value={value}>
      {children}
      {open && <AssessmentModal key={session} prefill={prefill} onClose={() => setOpen(false)} />}
    </AssessmentContext.Provider>
  );
}

export function useAssessment() {
  const ctx = useContext(AssessmentContext);
  if (!ctx) throw new Error("useAssessment must be used inside <AssessmentProvider>");
  return ctx;
}
