import "dotenv/config";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { createServer, request, type Server } from "node:http";
import { invokeLLM } from "./_core/llm";
import { createApp } from "./app";

// Never contacts a provider in default CI, even if a developer has credentials set.
describe.skipIf(process.env.RUN_LIVE_OPENROUTER_TESTS !== "1")("OpenRouter live opt-in", () => {
  let server: Server;
  let base: string;
  beforeAll(async () => {
    // Reproduce HTTPS termination upstream of Express, without trusting proxy headers.
    vi.stubEnv("NODE_ENV", "production"); vi.stubEnv("APP_ORIGIN", "");
    server = createServer(createApp());
    await new Promise<void>(resolve => server.listen(0, "127.0.0.1", resolve));
    base = `http://127.0.0.1:${(server.address() as any).port}`;
  });
  afterAll(async () => {
    if (server) await new Promise<void>((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
    vi.unstubAllEnvs();
  });
  function post(route: string, input: Record<string, string>) {
    return new Promise<{ status: number; data: any; errorCode?: string; elapsedMs: number }>((resolve, reject) => {
      const start = Date.now();
      // fetch rewrites Host in this runtime; Node HTTP preserves the actual proxy Host.
      const req = request(`${base}/api/trpc/scamAnalyzer.${route}`, {
        method: "POST", headers: { host: "www.digitalguards.ca", origin: "https://www.digitalguards.ca", "content-type": "application/json", "sec-fetch-site": "same-origin" },
      }, res => {
        let text = "";
        res.setEncoding("utf8"); res.on("data", chunk => { text += chunk; });
        res.on("end", () => {
          try {
            const body = JSON.parse(text);
            resolve({ status: res.statusCode!, data: body.result?.data?.json, errorCode: body.error?.json?.data?.code, elapsedMs: Date.now() - start });
          } catch { reject(new Error("Invalid local HTTP response")); }
        });
      });
      req.on("error", () => reject(new Error("Local HTTP request failed")));
      req.setTimeout(23_000, () => req.destroy(new Error("Local HTTP deadline")));
      req.end(JSON.stringify({ json: input }));
    });
  }
  function record(route: string, response: Awaited<ReturnType<typeof post>>) {
    // Only categories and timings; never log submitted text or model output.
    console.info("[live-openrouter]", JSON.stringify({ route, status: response.status, elapsedMs: response.elapsedMs, source: response.data?.source, aiUnavailableReason: response.data?.aiUnavailableReason }));
  }
  it("reaches validation behind the canonical production TLS origin without provider access", async () => {
    const response = await post("analyze", { message: "" });
    expect(response.status).toBe(400);
    expect(response.errorCode).toBe("BAD_REQUEST");
  });
  it("returns validated structured JSON through the fixed server-side endpoint", async () => {
    expect(Boolean(process.env.OPENROUTER_API_KEY?.trim()), "Set OPENROUTER_API_KEY to run this opt-in test").toBe(true);
    const result = await invokeLLM({
      messages: [{ role: "user", content: 'Return JSON with answer set to "OK".' }],
      outputSchema: { name: "live_check", strict: true, schema: { type: "object", properties: { answer: { type: "string", enum: ["OK"] } }, required: ["answer"], additionalProperties: false } },
      reasoning: { effort: "low" },
      maxTokens: 800,
      timeoutMs: 20_000,
      maxAttempts: 1,
    });
    expect(JSON.parse(String(result.choices[0].message.content))).toEqual({ answer: "OK" });
  }, 25_000);
  it("returns a real AI assessment for a synthetic scam through production-like HTTP", async () => {
    const response = await post("analyze", { message: "Urgent: your bank account is locked. Send $500 in gift cards to unlock it. Do not call your bank." });
    record("analyze", response);
    expect(response.status).toBe(200);
    const result = response.data;
    expect(result.source, `Local fallback is not AI success; category=${result.aiUnavailableReason ?? "none"}`).toBe("ai");
    expect(result.riskLevel).toBe("dangerous");
    expect(result.redFlags.length).toBeGreaterThan(0);
    expect(result.advice.length).toBeGreaterThan(20);
  }, 25_000);
  it("returns a substantive real technology guide through production-like HTTP", async () => {
    const response = await post("techHelp", { question: "How do I make the text bigger on my iPhone? Give me a short beginner guide." });
    record("techHelp", response);
    expect(response.status).toBe(200);
    const result = response.data;
    expect(result.source, `Local fallback is not AI success; category=${result.aiUnavailableReason ?? "none"}`).toBe("ai");
    expect(result.steps.length).toBeGreaterThan(0);
    expect(result.steps[0].instruction.length).toBeGreaterThan(20);
    expect(result.troubleshooting.length).toBeGreaterThan(0);
  }, 25_000);
});
