// Base44 replacement for the contact form.
//
// The original site called `base44.entities.ContactSubmission.create(...)`,
// which persisted submissions to Base44's hosted database. That dependency has
// been removed. This handler works with no backend out of the box (stores
// submissions in localStorage so nothing is lost), and can optionally forward
// to any HTTP endpoint or form service you choose.
//
// Submissions are emailed to hello@adeospace.co.uk via the clouvie-backend
// (Laravel + Resend) endpoint below. Override with VITE_CONTACT_ENDPOINT in a
// .env file to point at a different backend if needed.

const DEFAULT_ENDPOINT = "https://backend.clouvie.com/api/adeospace/contact";
const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT || DEFAULT_ENDPOINT;

export async function submitContact(submission) {
  const record = { ...submission, created_at: new Date().toISOString() };

  // Always keep a local copy so a submission is never silently lost.
  try {
    const key = "adeospace_contact_submissions";
    const existing = JSON.parse(localStorage.getItem(key) || "[]");
    existing.push(record);
    localStorage.setItem(key, JSON.stringify(existing));
  } catch {
    // localStorage unavailable (private mode etc.) — ignore.
  }

  // Forward to a real endpoint if one is configured.
  if (ENDPOINT) {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(record),
    });
    if (!res.ok) throw new Error(`Submission failed: ${res.status}`);
  }

  return record;
}
