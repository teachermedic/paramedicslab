// Retired classroom room endpoints; all other requests remain static assets.
export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname;
    if (path === "/api/monitor/rooms" || path.startsWith("/api/monitor/rooms/")) {
      return Response.json({ error: "Live classroom rooms have been retired." }, {
        status: 410, headers: { "Cache-Control": "no-store" }
      });
    }
    return env.ASSETS.fetch(request);
  }
};
