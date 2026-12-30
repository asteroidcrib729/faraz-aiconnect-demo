import assert from "node:assert/strict";
import test from "node:test";
import {
  PROJECTS,
  READINESS_CHECKS,
  getReadinessChecklist,
  searchProjects,
} from "./catalog.ts";
import { createRateLimit, visitorAddress } from "./rateLimit.mjs";

test("searchProjects returns all projects with no filters", () => {
  assert.equal(searchProjects({}).length, PROJECTS.length);
});

test("searchProjects filters by category, stack, and free-text query", () => {
  const fullstack = searchProjects({ category: "fullstack" });
  assert.ok(fullstack.some((p) => p.id === "spotter-weather-routing"));

  const django = searchProjects({ stack: "django" });
  assert.equal(django.length, 1);
  assert.equal(django[0].id, "spotter-weather-routing");

  const mcp = searchProjects({ query: "MCP" });
  assert.ok(mcp.some((p) => p.id === "faraz-aiconnect-demo"));
});

test("searchProjects returns empty array when nothing matches", () => {
  assert.deepEqual(searchProjects({ stack: "cobol-9000" }), []);
});

test("getReadinessChecklist filters by area and severity", () => {
  assert.equal(getReadinessChecklist({}).length, READINESS_CHECKS.length);
  const secBlockers = getReadinessChecklist({ area: "security", severity: "blocker" });
  assert.ok(secBlockers.length >= 1);
  assert.ok(secBlockers.every((i) => i.area === "security" && i.severity === "blocker"));
});

test("rate limiter enforces sliding window per visitor address", () => {
  const check = createRateLimit({ limit: 2, windowMs: 1000 });
  assert.equal(check("1.2.3.4", 100).ok, true);
  assert.equal(check("1.2.3.4", 200).ok, true);
  const blocked = check("1.2.3.4", 300);
  assert.equal(blocked.ok, false);
  assert.ok(blocked.retryAfterSeconds >= 1);
  // Different IP gets independent quota
  assert.equal(check("5.6.7.8", 300).ok, true);
  // After window resets, quota restores
  assert.equal(check("1.2.3.4", 1200).ok, true);
});

test("visitorAddress extracts first IP from header or falls back cleanly", () => {
  const h = new Headers({ "x-real-ip": "203.0.113.5, 10.0.0.1" });
  assert.equal(visitorAddress(h, "x-real-ip"), "203.0.113.5");
  assert.equal(visitorAddress(new Headers(), "x-real-ip"), "anonymous");
});
