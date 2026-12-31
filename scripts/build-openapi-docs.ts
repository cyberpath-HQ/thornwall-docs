// SPDX-License-Identifier: Apache-2.0
// Prepare static API reference assets and generated public metadata files.
import { cpFile, copyFile, mkdir, readFile, readdir, writeFile } from "./fs-helpers";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "./site-config";

const OPENAPI_DIR = "public/openapi";
const SCALAR_SOURCE = "node_modules/@scalar/api-reference/dist/browser/standalone.js";
const SCALAR_TARGET = "public/scalar/standalone.js";

interface OpenApiInfo {
  title?: unknown;
  version?: unknown;
}

interface OpenApiDocument {
  openapi?: unknown;
  info?: OpenApiInfo | null;
  paths?: unknown;
}

/**
 * Validate that a parsed JSON document is an OpenAPI 3.1 specification.
 * @param document parsed JSON value
 * @returns list of validation errors
 */
export function validateOpenApiDocument(document: unknown): string[] {
  const errors: string[] = [];
  if (document === null || typeof document !== "object" || Array.isArray(document)) {
    return ["document must be a JSON object"];
  }
  const spec = document as OpenApiDocument;
  if (typeof spec.openapi !== "string" || !spec.openapi.startsWith("3.1.")) {
    errors.push("openapi must be a 3.1.x version string");
  }
  if (spec.info === null || spec.info === undefined || typeof spec.info !== "object") {
    errors.push("info object is required");
  } else {
    if (typeof spec.info.title !== "string" || spec.info.title.length === 0) {
      errors.push("info.title is required");
    }
    if (typeof spec.info.version !== "string" || spec.info.version.length === 0) {
      errors.push("info.version is required");
    }
  }
  if (spec.paths === null || spec.paths === undefined || typeof spec.paths !== "object" || Array.isArray(spec.paths)) {
    errors.push("paths object is required");
  }
  return errors;
}

/**
 * Render the public llms.txt navigation summary for agents.
 * @returns Markdown content for public/llms.txt
 */
export function renderLlmsTxt(): string {
  return [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    "## Primary pages",
    "",
    `- [Documentation home](${SITE_URL}/): overview of Thornwall documentation.`,
    `- [API reference](${SITE_URL}/api-reference/): static Scalar reference pages.`,
    `- [OpenAPI 3.1 specification](${SITE_URL}/openapi/thornwall-api-3.1.json): generated API contract.`,
    "",
    "## Technical notes",
    "",
    "- The website is built as a static site with Astro and Tailwind CSS.",
    "- OpenAPI specifications are generated from Rust contracts and published by the documentation API pipeline.",
    "",
  ].join("\n");
}

/**
 * Render public/robots.txt with the canonical sitemap location.
 * @returns robots.txt content
 */
export function renderRobotsTxt(): string {
  return [
    "User-agent: *",
    "Allow: /",
    `Sitemap: ${SITE_URL}/sitemap-index.xml`,
    "",
  ].join("\n");
}

async function validatePublicSpecs(): Promise<void> {
  const entries = await readdir(OPENAPI_DIR).catch(() => [] as string[]);
  const specFiles = entries.filter((name) => name.endsWith(".json")).sort();
  if (specFiles.length === 0) {
    throw new Error("no OpenAPI JSON files found under public/openapi");
  }
  for (const name of specFiles) {
    const raw = await readFile(`${OPENAPI_DIR}/${name}`, "utf8");
    let document: unknown;
    try {
      document = JSON.parse(raw);
    } catch (error) {
      throw new Error(`invalid JSON in ${OPENAPI_DIR}/${name}: ${String(error)}`);
    }
    const errors = validateOpenApiDocument(document);
    if (errors.length > 0) {
      throw new Error(`${OPENAPI_DIR}/${name}: ${errors.join("; ")}`);
    }
    process.stdout.write(`validated OpenAPI 3.1 document ${OPENAPI_DIR}/${name}\n`);
  }
}

async function copyScalarBundle(): Promise<void> {
  try {
    await copyFile(SCALAR_SOURCE, SCALAR_TARGET);
    process.stdout.write(`copied static Scalar bundle to ${SCALAR_TARGET}\n`);
  } catch (error) {
    throw new Error(
      `unable to copy Scalar standalone bundle from ${SCALAR_SOURCE}: ${String(error)}`,
    );
  }
}

/**
 * Prepare generated API reference assets and public metadata files.
 */
export async function main(): Promise<void> {
  await mkdir("public/scalar", { recursive: true });
  await validatePublicSpecs();
  await copyScalarBundle();
  await writeFile("public/llms.txt", renderLlmsTxt(), "utf8");
  await writeFile("public/robots.txt", renderRobotsTxt(), "utf8");
  await cpFile(".gitkeep", "public/scalar/.gitkeep").catch(() => {});
  process.stdout.write("generated public/llms.txt and public/robots.txt\n");
}

const invokedPath = process.argv[1];
if (invokedPath && invokedPath.endsWith("build-openapi-docs.ts")) {
  await main();
}
