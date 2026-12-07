import { contactSchema } from "../lib/validation.ts";

export interface Env {
  ASSETS: Fetcher;
  RESEND_API_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
  CONTACT_FROM_EMAIL?: string;
  CONTACT_TO_EMAIL?: string;
}

function jsonResponse(body: unknown, status: number, extraHeaders?: Record<string, string>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      ...extraHeaders,
    },
  });
}

export async function handleContactPost(request: Request, env: Env): Promise<Response> {
  // 1. Reject if Origin header is not the same origin as the request URL
  const origin = request.headers.get("Origin");
  const requestUrl = new URL(request.url);

  if (origin && origin !== requestUrl.origin) {
    return jsonResponse({ ok: false, error: "validation" }, 403);
  }

  // 2. Parse JSON & re-validate with Zod
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: "validation" }, 400);
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: "validation" }, 400);
  }

  const data = parsed.data;

  // 3. Spam protection: Honeypot filled OR submitted in < 3 seconds
  const now = Date.now();
  const isHoneypotFilled = Boolean(data.website && data.website.trim().length > 0);
  const isTooFast = typeof data.timestamp === "number" && now - data.timestamp < 3000;

  if (isHoneypotFilled || isTooFast) {
    return jsonResponse({ ok: true }, 200);
  }

  // Ensure required secrets are present before verifying/sending
  const turnstileSecret = env.TURNSTILE_SECRET_KEY;
  const resendApiKey = env.RESEND_API_KEY;
  if (!turnstileSecret || !resendApiKey) {
    return jsonResponse({ ok: false, error: "send" }, 500);
  }

  // 4. Verify Turnstile token
  if (!data.turnstileToken) {
    return jsonResponse({ ok: false, error: "spam" }, 400);
  }

  const formData = new FormData();
  formData.append("secret", turnstileSecret);
  formData.append("response", data.turnstileToken);
  const ip = request.headers.get("CF-Connecting-IP");
  if (ip) {
    formData.append("remoteip", ip);
  }

  try {
    const verifyRes = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: formData,
    });

    const outcome = (await verifyRes.json()) as { success: boolean };
    if (!outcome.success) {
      return jsonResponse({ ok: false, error: "spam" }, 400);
    }
  } catch {
    return jsonResponse({ ok: false, error: "spam" }, 400);
  }

  // 5. Send plain-text email with Resend
  const fromEmail = env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";
  const toEmail = env.CONTACT_TO_EMAIL || "daxsoni516@gmail.com";
  const subject = `New project enquiry: ${data.projectType}`;

  const textBody = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Project Type: ${data.projectType}`,
    "",
    "Message:",
    data.message,
  ].join("\n");

  try {
    const emailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: data.email,
        subject,
        text: textBody,
      }),
    });

    if (!emailRes.ok) {
      return jsonResponse({ ok: false, error: "send" }, 500);
    }

    return jsonResponse({ ok: true }, 200);
  } catch {
    return jsonResponse({ ok: false, error: "send" }, 500);
  }
}
