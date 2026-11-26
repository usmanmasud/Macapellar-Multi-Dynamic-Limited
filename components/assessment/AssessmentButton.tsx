"use client";

import { useAssessment } from "./AssessmentProvider";
import type { AssessmentInput } from "@/lib/validation";

interface Props extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  prefill?: Partial<AssessmentInput>;
}

/** Any button that opens the "Request a Site Assessment" modal. Usable from server components. */
export function AssessmentButton({ prefill, children, type = "button", ...rest }: Props) {
  const { openAssessment } = useAssessment();
  return (
    <button type={type} onClick={() => openAssessment(prefill)} {...rest}>
      {children}
    </button>
  );
}
