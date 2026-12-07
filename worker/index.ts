import { Env, handleContactPost } from "./contact.ts";

const worker: ExportedHandler<Env> = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/contact" || url.pathname === "/api/contact/") {
      if (request.method === "POST") {
        return handleContactPost(request, env);
      }

      return new Response(JSON.stringify({ ok: false, error: "method_not_allowed" }), {
        status: 405,
        headers: {
          "Content-Type": "application/json",
          Allow: "POST",
        },
      });
    }

    return env.ASSETS.fetch(request);
  },
};

export default worker;
