/* Validates a contact message and returns only the fields the mail service may receive.
   The browser sends those to FormSubmit itself. Nothing is stored here. */
const recent = new Map<string, { count: number; until: number }>();

const reply = (status: number, body: object) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
const reject = (status: number, error: string) => reply(status, { ok: false, error });

function allowedOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || origin === `https://${host}`) return true;
  return process.env.VERCEL !== "1" && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin) && origin === `http://${host}`;
}

export async function POST(request: Request) {
  if (!/^application\/json\b/i.test(request.headers.get("content-type") || "")) return reject(415, "JSON required.");
  if (!allowedOrigin(request)) return reject(403, "Invalid origin.");
  if (Number(request.headers.get("content-length")) > 16000) return reject(413, "Message too long.");

  const raw = await request.text();
  if (raw.length > 16000) return reject(413, "Message too long.");
  let body: Record<string, unknown> = {};
  try {
    body = JSON.parse(raw) || {};
  } catch {
    return reject(400, "Check your name, email, subject and message.");
  }

  const field = (key: string, min: number, max: number) => {
    const value = body[key];
    return typeof value === "string" && value.trim().length >= min && value.length <= max ? value : null;
  };
  const name = field("name", 2, 80);
  const email = field("email", 5, 254);
  const subject = field("subject", 1, 120);
  const message = field("message", 10, 3000);
  if (body.website || !name || !email || !subject || !message || /[\r\n]/.test(name + subject + email) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return reject(400, "Check your name, email, subject and message.");

  // ponytail: per-instance throttle, resets on a cold start. Use a shared store if abuse appears.
  const ip = request.headers.get("x-vercel-forwarded-for") || "unknown";
  const now = Date.now();
  for (const [key, entry] of recent) if (entry.until <= now) recent.delete(key);
  const entry = recent.get(ip) || { count: 0, until: now + 60000 };
  recent.set(ip, entry);
  if (++entry.count > 3) return reject(429, "Please wait a minute before trying again.");

  // The recipient is fixed in the site. Never accept provider control fields from the form.
  return reply(200, {
    validated: true,
    fields: { name: name.trim(), email: email.trim(), _replyto: email.trim(), _subject: `A new portfolio enquiry: ${subject.trim()}`, _template: "table", message: message.trim() },
  });
}
