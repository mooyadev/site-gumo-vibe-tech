import { describe, it } from "node:test";
import assert from "node:assert/strict";
import worker from "../src/worker.js";

describe("GET /api/health", () => {
  it("retorna HTTP 200 com payload JSON oficial e timestamp ISO", async () => {
    const req = new Request("https://gumovibetech.com.br/api/health", {
      method: "GET",
    });
    const res = await worker.fetch(req);

    assert.equal(res.status, 200);
    assert.match(res.headers.get("content-type") || "", /application\/json/i);
    assert.equal(res.headers.get("cache-control"), "no-store");

    const data = await res.json();
    assert.equal(data.status, "ok");
    assert.equal(data.product, "site-gumo-vibe-tech");
    assert.equal(data.version, "2.8.0");
    assert.equal(data.domain, "gumovibetech.com.br");
    assert.equal(typeof data.timestamp, "string");
    assert.ok(!Number.isNaN(Date.parse(data.timestamp)), "timestamp deve ser ISO-8601 válido");
    assert.match(data.timestamp, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/);
  });

  it("aceita barra final em /api/health/ e método HEAD", async () => {
    const res = await worker.fetch(
      new Request("https://gumovibetech.com.br/api/health/", { method: "HEAD" })
    );
    assert.equal(res.status, 200);
    assert.equal(await res.text(), "");
  });

  it("responde 204 para OPTIONS em /api/health", async () => {
    const res = await worker.fetch(
      new Request("https://gumovibetech.com.br/api/health", { method: "OPTIONS" })
    );
    assert.equal(res.status, 204);
  });

  it("responde 405 para método POST em /api/health", async () => {
    const res = await worker.fetch(
      new Request("https://gumovibetech.com.br/api/health", { method: "POST" })
    );
    assert.equal(res.status, 405);
  });

  it("responde 404 para rotas inexistentes fora de /api/health", async () => {
    const res = await worker.fetch(
      new Request("https://gumovibetech.com.br/api/desconhecido", { method: "GET" })
    );
    assert.equal(res.status, 404);
  });
});
