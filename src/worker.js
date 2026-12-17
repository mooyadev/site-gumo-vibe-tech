const HEALTH_METADATA = Object.freeze({
  status: "ok",
  product: "site-gumo-vibe-tech",
  version: "2.8.0",
  domain: "gumovibetech.com.br",
});

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const pathname = url.pathname.replace(/\/+$/, "") || "/";

    if (pathname === "/api/health") {
      if (request.method === "OPTIONS") {
        return new Response(null, {
          status: 204,
          headers: {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
            "Cache-Control": "no-store",
          },
        });
      }

      if (request.method !== "GET" && request.method !== "HEAD") {
        return new Response(
          JSON.stringify({ error: "Method Not Allowed" }),
          {
            status: 405,
            headers: {
              "Content-Type": "application/json; charset=utf-8",
              "Allow": "GET, HEAD, OPTIONS",
              "Cache-Control": "no-store",
            },
          }
        );
      }

      const payload = {
        ...HEALTH_METADATA,
        timestamp: new Date().toISOString(),
      };

      return new Response(
        request.method === "HEAD" ? null : JSON.stringify(payload),
        {
          status: 200,
          headers: {
            "Content-Type": "application/json; charset=utf-8",
            "Cache-Control": "no-store",
            "Access-Control-Allow-Origin": "*",
          },
        }
      );
    }

    return new Response("Not Found", {
      status: 404,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
      },
    });
  },
};
