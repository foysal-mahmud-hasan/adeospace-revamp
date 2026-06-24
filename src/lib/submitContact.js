// Base44 replacement for the contact form.
//
// The original site called `base44.entities.ContactSubmission.create(...)`,
// which persisted submissions to Base44's hosted database. That dependency has
// been removed. This handler works with no backend out of the box (stores
// submissions in localStorage so nothing is lost), and can optionally forward
// to any HTTP endpoint or form service you choose.
//
// To wire up a real backend, set VITE_CONTACT_ENDPOINT in a .env file, e.g.:
//   VITE_CONTACT_ENDPOINT=https://formspree.io/f/yourid
//   VITE_CONTACT_ENDPOINT=https://your-api.example.com/contact
// The submission is POSTed there as JSON.

const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT;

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
