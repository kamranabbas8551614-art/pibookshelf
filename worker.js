export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = env.ALLOWED_ORIGIN || "https://kamranabbas8551614-art.github.io";
    const headers = {
      "Access-Control-Allow-Origin": origin === allowed ? origin : allowed,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Content-Type": "application/json",
    };
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
    if (request.method !== "POST") return new Response('{"error":"POST only"}', { status: 405, headers });
    const body = await request.json().catch(() => ({}));
    const paymentId = body.paymentId || "";
    const txid = body.txid || "";
    const path = new URL(request.url).pathname;
    const auth = { Authorization: "Key " + (env.PI_API_KEY || ""), "Content-Type": "application/json" };
    if (path === "/approve") {
      const r = await fetch("https://api.minepi.com/v2/payments/" + paymentId + "/approve", { method: "POST", headers: auth });
      return new Response(await r.text(), { status: r.status, headers });
    }
    if (path === "/complete") {
      const r = await fetch("https://api.minepi.com/v2/payments/" + paymentId + "/complete", { method: "POST", headers: auth, body: JSON.stringify({ txid }) });
      return new Response(await r.text(), { status: r.status, headers });
    }
    return new Response('{"error":"Not found"}', { status: 404, headers });
  },
};
