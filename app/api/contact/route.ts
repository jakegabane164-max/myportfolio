import { site } from "@/data/site";

const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(req: Request) {
  const body: unknown = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return fail("Invalid request.", 400);
  const get = (k: string) => {
    const v = (body as Record<string, unknown>)[k];
    return typeof v === "string" ? v.trim() : "";
  };
  if (get("website")) return fail("Message rejected.", 400); // honeypot
  const [name, email, subject, message] = ["name", "email", "subject", "message"].map(get);
  if (!name || name.length > 100 || !subject || subject.length > 150 || email.length > 200 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10 || message.length > 5000)
    return fail("Check your details. The message needs at least 10 characters.", 400);

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || site.email;
  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";
  if (!key) return fail("The contact form isn’t set up yet, so your message was not sent.", 503);

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to, reply_to: email, subject: `Portfolio: ${subject}`, text: `From: ${name} <${email}>\n\n${message}` }),
  }).catch(() => null);
  if (res && !res.ok) console.error("Resend error", res.status, await res.text());
  if (!res?.ok) return fail("The email service failed. Please try again later.", 502);
  return Response.json({ ok: true });
}
