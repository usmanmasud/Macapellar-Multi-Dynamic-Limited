/** Shared client + server validation for the "Request a Site Assessment" form. */

export const PROJECT_TYPES = [
  "Borehole Drilling",
  "Geophysical Survey",
  "Full Building Construction",
  "Smart Project Management",
  "Not sure yet",
] as const;

export const BUDGET_RANGES = [
  "Under ₦10M",
  "₦10M – ₦50M",
  "₦50M – ₦250M",
  "Over ₦250M",
  "Prefer not to say",
] as const;

export interface AssessmentInput {
  name: string;
  email: string;
  company: string;
  phone: string;
  projectType: string;
  location: string;
  budget: string;
  message: string;
  consent: boolean;
  website?: string; // honeypot
}

export type FieldErrors = Partial<Record<keyof AssessmentInput, string>>;

export const emptyAssessment: AssessmentInput = {
  name: "",
  email: "",
  company: "",
  phone: "",
  projectType: "",
  location: "",
  budget: "",
  message: "",
  consent: false,
  website: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9\s()-]{7,20}$/;

export function validateField<K extends keyof AssessmentInput>(
  key: K,
  value: AssessmentInput[K],
): string | undefined {
  const v = typeof value === "string" ? value.trim() : value;
  switch (key) {
    case "name":
      if (!v) return "Please enter your full name.";
      if ((v as string).length < 2) return "Name looks too short.";
      if ((v as string).length > 100) return "Name is too long.";
      return;
    case "email":
      if (!v) return "Work email is required.";
      if (!EMAIL_RE.test(v as string)) return "Enter a valid email address.";
      return;
    case "phone":
      if (v && !PHONE_RE.test(v as string)) return "Enter a valid phone number.";
      return;
    case "company":
      if ((v as string).length > 120) return "Organisation name is too long.";
      return;
    case "projectType":
      if (!v) return "Select a project type.";
      if (!(PROJECT_TYPES as readonly string[]).includes(v as string)) return "Select a project type.";
      return;
    case "location":
      if (!v) return "Tell us where the site is located.";
      if ((v as string).length > 160) return "Location is too long.";
      return;
    case "message":
      if ((v as string).length > 2000) return "Please keep this under 2,000 characters.";
      return;
    case "consent":
      if (!v) return "Please accept so we can contact you about this request.";
      return;
    default:
      return;
  }
}

export function validateAssessment(input: AssessmentInput): FieldErrors {
  const errors: FieldErrors = {};
  (Object.keys(emptyAssessment) as Array<keyof AssessmentInput>).forEach((key) => {
    const err = validateField(key, input[key]);
    if (err) errors[key] = err;
  });
  return errors;
}
