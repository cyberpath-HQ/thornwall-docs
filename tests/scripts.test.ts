// SPDX-License-Identifier: Apache-2.0
// TypeScript tests for documentation scripts and repository rules, run with Bun.
import { expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

import { findBrokenLinks, routeForPage } from "../scripts/check-links";
import { validateOpenApiDocument } from "../scripts/build-openapi-docs";

test("routeForPage maps index and nested routes", () => {
  expect(routeForPage("index.astro")).toBe("/");
  expect(routeForPage("api-reference/index.astro")).toBe("/api-reference/");
  expect(routeForPage("guides/install.astro")).toBe("/guides/install/");
});

test("validateOpenApiDocument accepts the bootstrap contract", () => {
  const raw = readFileSync("public/openapi/thornwall-api-3.1.json", "utf8");
  const document: unknown = JSON.parse(raw);
  expect(validateOpenApiDocument(document)).toEqual([]);
});

test("validateOpenApiDocument rejects invalid documents", () => {
  expect(validateOpenApiDocument(null).length).toBeGreaterThan(0);
  expect(validateOpenApiDocument({ openapi: "3.0.3", info: {}, paths: {} }).length).toBeGreaterThan(0);
  expect(
    validateOpenApiDocument({ openapi: "3.1.0", info: { title: "x", version: "1" }, paths: [] })
      .length,
  ).toBeGreaterThan(0);
});

test("findBrokenLinks reports missing internal route", () => {
  const routes = new Set(["/", "/api-reference/"]);
  expect(findBrokenLinks('<a href="/api-reference/">ok</a>', routes)).toEqual([]);
  expect(findBrokenLinks('<a href="/missing/">bad</a>', routes)).toEqual(["/missing/"]);
  expect(findBrokenLinks('<a href="https://example.com">external</a>', routes)).toEqual([]);
});

test("package.json pins exact dependency versions without ranges", () => {
  const manifest = JSON.parse(readFileSync("package.json", "utf8")) as {
    dependencies: Record<string, string>;
    devDependencies: Record<string, string>;
    packageManager?: string;
  };
  const all: Record<string, string> = { ...manifest.dependencies, ...manifest.devDependencies };
  for (const [name, version] of Object.entries(all)) {
    expect(name).toMatch(/^[@a-z0-9._/-]+$/);
    expect(version).not.toMatch(/^[\^~*]|latest|next/);
    expect(version).toMatch(/^\d+\.\d+\.\d+$/);
  }
  expect(manifest.dependencies.astro).toBeDefined();
  expect(manifest.dependencies.tailwindcss).toBeDefined();
  expect(manifest.packageManager).toMatch(/^bun@\d+\.\d+\.\d+$/);
});

test("static site configuration builds a static output", () => {
  const config = readFileSync("astro.config.ts", "utf8");
  expect(config).toMatch(/output:\s*"static"/);
});

test("brand assets and favicon are present", () => {
  expect(existsSync("assets/brand/logo-light.svg")).toBe(true);
  expect(existsSync("assets/brand/logo-dark.svg")).toBe(true);
  expect(existsSync("public/favicon.svg")).toBe(true);
  expect(existsSync("public/brand/logo-light.svg")).toBe(true);
  expect(existsSync("public/brand/logo-dark.svg")).toBe(true);
});

test("lint-dash passes on the repository", () => {
  const result = spawnSync("./scripts/lint-dash", [], { encoding: "utf8" });
  expect(result.status).toBe(0);
});

test("validate-branches enforces release branch names", () => {
  const allowed = spawnSync("./scripts/validate-branches", ["alpha-0.x"], {
    encoding: "utf8",
  });
  expect(allowed.status).toBe(0);
  const rejected = ["main", "master", "alpha-0.1.x", "beta-0.2.1"];
  for (const branch of rejected) {
    const result = spawnSync("./scripts/validate-branches", [branch], { encoding: "utf8" });
    expect(result.status).not.toBe(0);
  }
});

test("check-links passes on the source tree", () => {
  const result = spawnSync("bun", ["run", "scripts/check-links.ts"], { encoding: "utf8" });
  expect(result.status).toBe(0);
});

test("release manifest pins version 0.1.0", () => {
  const manifest = readFileSync("release/versions.toml", "utf8");
  expect(manifest).toMatch(/version = "0\.1\.0"/);
  expect(manifest).toMatch(/id = "docs-site"/);
});
