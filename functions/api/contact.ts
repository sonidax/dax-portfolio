import { contactSchema } from "../../lib/validation.ts";

interface Env {
  RESEND_API_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
  CONTACT_FROM_EMAIL?: string;
  CONTACT_TO_EMAIL?: string;
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const { request, env } = context;

  // 1. Reject if Origin header is not the same origin as the request URL
  const origin = request.headers.get("Origin");
  const requestUrl = new URL(request.url);

  if (origin && origin !== requestUrl.origin) {
    return new Response(JSON.stringify({ ok: false, error: "validation" }), {
      status: 403,
      headers: { "Content-Type": "application/json" },
    });
  }

  // 2. Parse JSON & re-validate with Zod
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ ok: false, error: "validation" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return new Response(JSON.stringify({ ok: false, error: "validation" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const data = parsed.data;

  // 3. Spam protection: Honeypot filled OR submitted in < 3 seconds
  const now = Date.now();
  const isHoneypotFilled = Boolean(data.website && data.website.trim().length > 0);
  const isTooFast = typeof data.timestamp === "number" && now - data.timestamp < 3000;

  if (isHoneypotFilled || isTooFast) {
    // Return success quietly and do not send
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  // 4. Verify Turnstile token if TURNSTILE_SECRET_KEY is configured
  const turnstileSecret = env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    if (!data.turnstileToken) {
      return new Response(JSON.stringify({ ok: false, error: "spam" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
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
        return new Response(JSON.stringify({ ok: false, error: "spam" }), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        });
      }
    } catch {
      return new Response(JSON.stringify({ ok: false, error: "spam" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }
  }

  // 5. Send plain-text email with Resend
  const resendApiKey = env.RESEND_API_KEY;
  if (!resendApiKey) {
    console.warn("RESEND_API_KEY not set. Email dispatch skipped in this environment.");
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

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
      return new Response(JSON.stringify({ ok: false, error: "send" }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch {
    return new Response(JSON.stringify({ ok: false, error: "send" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
};
