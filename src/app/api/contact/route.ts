import { validateContact, type ContactInput } from "@/lib/contact";
import { site } from "@/site.config";

/**
 * Demo / early-access requests from the contact form.
 *
 * Env vars (set in Vercel → Project → Settings → Environment Variables):
 *   RESEND_API_KEY      Resend API key.
 *   CONTACT_TO_EMAIL    Where requests are delivered, e.g. hello@yourdomain.in
 *   CONTACT_FROM_EMAIL  Optional sender on a domain verified in Resend,
 *                       e.g. "Practice Up <website@yourdomain.in>".
 *                       Defaults to Resend's test sender.
 * If RESEND_API_KEY or CONTACT_TO_EMAIL is missing, the request is logged and
 * the visitor still sees a success message.
 */

// --- Simple in-memory rate limit: 5 requests per IP per 10 minutes. ---
// Each server instance keeps its own counts, which is enough to stop casual abuse.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
    }
  }
  return recent.length > MAX_REQUESTS;
}

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const labels: Record<keyof ContactInput, string> = {
  name: "Name",
  clinic: "Clinic",
  city: "City",
  phone: "Phone",
  email: "Email",
  doctors: "Doctors",
  message: "Message",
};

async function sendEmail(data: ContactInput, apiKey: string, to: string) {
  const fields = Object.keys(labels) as (keyof ContactInput)[];
  const text = fields.map((k) => `${labels[k]}: ${data[k] || "-"}`).join("\n");
  const html = `<h2>New demo request</h2><table cellpadding="6">${fields
    .map(
      (k) =>
        `<tr><th align="left" valign="top">${labels[k]}</th><td style="white-space:pre-wrap">${escapeHtml(
          data[k] || "-",
        )}</td></tr>`,
    )
    .join("")}</table>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || `${site.name} website <onboarding@resend.dev>`,
      to: [to],
      reply_to: data.email,
      subject: `Demo request: ${data.clinic}, ${data.city}`.replace(/[\r\n]+/g, " "),
      text,
      html,
    }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!res.ok) {
    throw new Error(`Resend responded ${res.status}: ${await res.text()}`);
  }
}

export async function POST(request: Request) {
  if (rateLimited(clientIp(request))) {
    return Response.json(
      { ok: false, error: "Too many requests. Please wait a few minutes and try again." },
      { status: 429 },
    );
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error();
    body = parsed as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field. Pretend it worked.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return Response.json({ ok: true });
  }

  const result = validateContact(body);
  if (!result.ok) {
    return Response.json(
      { ok: false, error: "Please check the highlighted fields.", errors: result.errors },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !to) {
    console.log(
      "[contact] RESEND_API_KEY or CONTACT_TO_EMAIL not set; logging request instead:",
      result.data,
    );
    return Response.json({ ok: true });
  }

  try {
    await sendEmail(result.data, apiKey, to);
  } catch (err) {
    console.error("[contact] Failed to send email:", err);
    return Response.json(
      {
        ok: false,
        error: `Sorry, we couldn't send your request. Please email us at ${site.email} instead.`,
      },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
