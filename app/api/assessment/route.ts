import { NextResponse } from "next/server";
import { emptyAssessment, validateAssessment, type AssessmentInput } from "@/lib/validation";

export const runtime = "nodejs";

function makeReference() {
  const d = new Date();
  const ymd = `${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, "0")}${String(d.getUTCDate()).padStart(2, "0")}`;
  return `SA-${ymd}-${crypto.randomUUID().slice(0, 6).toUpperCase()}`;
}

export async function POST(req: Request) {
  let body: Partial<AssessmentInput>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Normalise: only accept known keys, coerce types.
  const input: AssessmentInput = { ...emptyAssessment };
  for (const key of Object.keys(emptyAssessment) as Array<keyof AssessmentInput>) {
    const v = body[key];
    if (key === "consent") input.consent = v === true;
    else if (typeof v === "string") (input[key] as string) = v.trim().slice(0, 2000);
  }

  // Bots fill the hidden honeypot — pretend success, store nothing.
  if (input.website) {
    return NextResponse.json({ ok: true, reference: makeReference() });
  }

  const errors = validateAssessment(input);
  if (Object.keys(errors).length) {
    return NextResponse.json({ error: "Please fix the highlighted fields.", errors }, { status: 422 });
  }

  const reference = makeReference();
  const { website: _hp, ...lead } = input;
  const payload = { reference, receivedAt: new Date().toISOString(), ...lead };

  // Forward to a CRM / Slack / Lambda / Zapier webhook if configured.
  const hook = process.env.ASSESSMENT_WEBHOOK_URL;
  if (hook) {
    try {
      const res = await fetch(hook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    } catch (err) {
      console.error("[assessment] webhook delivery failed", err);
      return NextResponse.json(
        { error: "We couldn't submit your request right now. Please email us directly." },
        { status: 502 },
      );
    }
  } else {
    console.info("[assessment] new request (no ASSESSMENT_WEBHOOK_URL set)", payload);
  }

  return NextResponse.json({ ok: true, reference });
}
