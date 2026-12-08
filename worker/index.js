export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders(env) });
    }
    if (request.method !== "POST") {
      return json({ ok: false, error: "Method not allowed" }, 405, env);
    }
    // basic rate limit placeholder
    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    // validate turnstile
    const body = await request.json().catch(() => null);
    if (!body) return json({ ok: false, error: "Invalid JSON" }, 400, env);
    if (body.honeypot) return json({ ok: false, error: "Spam detected" }, 400, env);
    const turnstileRes = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret: env.TURNSTILE_SECRET_KEY, response: body.turnstileToken || "" }),
    });
    const turnstileData = await turnstileRes.json();
    if (!turnstileData.success) return json({ ok: false, error: "Turnstile failed" }, 400, env);
    // forward to apps script
    const forward = await fetch(env.APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret: env.APPS_SCRIPT_SECRET, ...body }),
    });
    const result = await forward.json();
    return json(result, forward.status, env);
  },
};

function corsHeaders(env) {
  return {
    "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
}
function json(data, status, env) {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json", ...corsHeaders(env) } });
}
