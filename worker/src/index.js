const json = (value, status = 200) => new Response(JSON.stringify(value), { status, headers: { "content-type": "application/json; charset=utf-8" } });

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname === "/health") {
      return json({ ok: true, service: "Gamee Modder Rubika", status: "scaffold", botConnected: false });
    }
    if (request.method === "POST" && url.pathname === "/webhook") {
      return json({ ok: false, error: "Rubika webhook is not configured yet", status: "not_implemented" }, 501);
    }
    return json({ ok: false, error: "Not found" }, 404);
  },
};
