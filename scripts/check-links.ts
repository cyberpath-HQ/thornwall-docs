// SPDX-License-Identifier: Apache-2.0
// Static internal link checker for Astro pages and Markdown content.
import { readdir, readFile } from "./fs-helpers";
import { existsSync } from "node:fs";
import { join, resolve } from "node:path";

const PAGES_ROOT = "src/pages";
const PUBLIC_ROOT = "public";

/**
 * Map a source page file to its static route path.
 * @param relativePath path below src/pages
 * @returns route path starting with a slash
 */
export function routeForPage(relativePath: string): string {
  const normalized = relativePath.split("\\").join("/");
  if (normalized === "index.astro") {
    return "/";
  }
  if (normalized.endsWith("/index.astro")) {
    return `/${normalized.slice(0, -"index.astro".length)}`;
  }
  return `/${normalized.replace(/\.astro$/, "")}/`;
}

async function listFiles(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true }).catch(() => []);
  const files: string[] = [];
  for (const entry of entries) {
    const full = join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await listFiles(full)));
    } else if (entry.isFile()) {
      files.push(full);
    }
  }
  return files;
}

function extractInternalLinks(source: string): string[] {
  const links: string[] = [];
  const attributePattern = /href=["']([^"']+)["']/g;
  let match = attributePattern.exec(source);
  while (match !== null) {
    links.push(match[1]);
    match = attributePattern.exec(source);
  }
  return links;
}

function isExternal(link: string): boolean {
  return /^(https?:|mailto:|tel:|#|data:)/.test(link);
}

/**
 * Validate internal links from page source text.
 * @param source page or component source
 * @param routes known static routes
 * @returns list of broken links
 */
export function findBrokenLinks(source: string, routes: Set<string>): string[] {
  const broken: string[] = [];
  for (const link of extractInternalLinks(source)) {
    if (isExternal(link)) {
      continue;
    }
    const withoutQuery = link.split(/[?#]/)[0];
    if (withoutQuery.length === 0) {
      continue;
    }
    if (withoutQuery.startsWith("/")) {
      const target = withoutQuery;
      const publicFile = resolve(PUBLIC_ROOT, `.${target}`);
      const routeMatch = routes.has(target) || routes.has(`${target}/`);
      const publicMatch = existsSync(publicFile);
      const generatedMatch = target.startsWith("/scalar/") || target.startsWith("/_astro/");
      if (!routeMatch && !publicMatch && !generatedMatch) {
        broken.push(link);
      }
    }
  }
  return broken;
}

/**
 * Check every internal link in the Static site source and fail on broken links.
 */
export async function main(): Promise<void> {
  const pageFiles = await listFiles(PAGES_ROOT);
  const astroPages = pageFiles.filter((file) => file.endsWith(".astro"));
  const routes = new Set<string>();
  for (const file of astroPages) {
    const relative = file.slice((PAGES_ROOT + "/").length);
    routes.add(routeForPage(relative));
  }
  const sourceFiles = [
    ...astroPages,
    ...(await listFiles("src/layouts")).filter((file) => file.endsWith(".astro")),
    ...(await listFiles("src/components")).filter((file) => file.endsWith(".astro")),
  ];
  const failures: string[] = [];
  for (const file of sourceFiles) {
    const source = await readFile(file, "utf8");
    for (const broken of findBrokenLinks(source, routes)) {
      failures.push(`${file}: broken internal link ${broken}`);
    }
  }
  if (failures.length > 0) {
    for (const failure of failures) {
      process.stderr.write(`${failure}\n`);
    }
    process.exitCode = 1;
    return;
  }
  process.stdout.write(
    `check-links: validated ${sourceFiles.length} source files and ${routes.size} routes\n`,
  );
}

const invokedPath = process.argv[1];
if (invokedPath && invokedPath.endsWith("check-links.ts")) {
  await main();
}
