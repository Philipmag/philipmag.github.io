import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { explainAIUnavailable } from "../src/lib/aiStatus";

describe("honest public AI availability explanations", () => {
  it.each([
    ["not_configured", "not configured"],
    ["configuration_error", "needs attention"],
    ["rate_limited", "usage limit"],
    ["timeout", "time limit"],
    ["provider_unavailable", "temporarily unavailable"],
    ["invalid_response", "response checks"],
    ["safety_rejected", "safety checks"],
  ])("explains %s without claiming a live answer", (reason, phrase) => {
    expect(explainAIUnavailable(reason)).toContain(phrase);
    expect(explainAIUnavailable(reason)).toMatch(/local guidance/i);
  });

  it.each([
    undefined,
    null,
    {},
    "provider secret: sk-private",
    "__proto__",
    "toString",
  ])("never echoes unknown provider text or inherited keys", reason => {
    expect(explainAIUnavailable(reason)).toBe(
      "Live AI is unavailable for this request. You can still use the local guidance below."
    );
  });

  it("connects both local result types to reasons without relabelling them as AI", () => {
    const home = readFileSync(
      new URL("../src/pages/Home.tsx", import.meta.url),
      "utf8"
    );
    expect(home).toContain(
      "explainAIUnavailable(scamResult.aiUnavailableReason)"
    );
    expect(home).toContain(
      "explainAIUnavailable(helpResult.aiUnavailableReason)"
    );
    expect(home).toContain("Local wording-based safety check");
    expect(home).toContain("not live AI");
    expect(home).toContain("Local quick guide");
  });
});
