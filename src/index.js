
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return Response.json({
        status: "ok",
        app: "Universal 2D V2",
        database: env.DB ? "connected" : "not connected"
      });
    }

    return env.ASSETS.fetch(request);
  }
};
