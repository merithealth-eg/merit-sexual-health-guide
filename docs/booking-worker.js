// Telegram webhook for the Merit booking bot.
// Telegram needs a 200; an Apps Script web app answers POST with a 302, which
// Telegram counts as a failed delivery. Answer 200 here, then forward the
// update to the existing Apps Script endpoint (it sends the code and writes
// the booking sheet exactly as before).
export default {
  async fetch(request, env, ctx) {
    if (request.method !== "POST") return new Response("ok");
    const secret = request.headers.get("X-Telegram-Bot-Api-Secret-Token") || "";
    if (env.WEBHOOK_SECRET && secret !== env.WEBHOOK_SECRET) return new Response("no", { status: 403 });
    const body = await request.text();
    if (body.includes('"update_id"') && env.APPS_SCRIPT_URL) ctx.waitUntil(push(body, env));
    return new Response("ok");
  },
};

async function push(body, env) {
  try {
    const res = await fetch(env.APPS_SCRIPT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Telegram-Bot-Api-Secret-Token": env.WEBHOOK_SECRET || "",
      },
      body,
    });
    await res.text();
  } catch (err) {}
}
