import { profile } from "@/data/profile";

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID as string | undefined;
const apiKey = import.meta.env.VITE_FIREBASE_API_KEY as string | undefined;
const collection =
  (import.meta.env.VITE_FIREBASE_COLLECTION as string | undefined) ?? "messages";

/** True when Firebase env vars are present. Otherwise the form falls back to email. */
export const isContactBackendConfigured = Boolean(projectId && apiKey);

/**
 * Writes one document to Firestore through its REST API. No SDK is bundled,
 * so the site stays light. Requires Firestore rules that allow `create` only
 * (see README).
 */
export async function sendMessage(payload: ContactPayload): Promise<void> {
  const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/${collection}?key=${apiKey}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fields: {
        name: { stringValue: payload.name },
        email: { stringValue: payload.email },
        message: { stringValue: payload.message },
        createdAt: { timestampValue: new Date().toISOString() },
        source: { stringValue: "portfolio" },
      },
    }),
  });
  if (!res.ok) throw new Error(`Firestore responded with ${res.status}`);
}

/** mailto fallback used when the backend isn't configured. */
export function mailtoHref({ name, email, message }: ContactPayload) {
  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
  return `mailto:${profile.email}?subject=${subject}&body=${body}`;
}
