<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/brand/logo-dark.svg"><img src="assets/brand/logo-light.svg" alt="Thornwall" width="320"></picture></p>

<p align="center">
  <img alt="License: Apache-2.0" src="https://img.shields.io/badge/License-Apache_2.0-blue?style=for-the-badge">
  <a href="https://github.com/cyberpath-hq/thornwall-docs/actions/workflows/ci.yml?branch=alpha-0.x"><img alt="CI status" src="https://github.com/cyberpath-hq/thornwall-docs/actions/workflows/ci.yml/badge.svg?branch=alpha-0.x"></a>
  <img alt="Release: alpha-0.1.0" src="https://img.shields.io/badge/release-alpha--0.1.0-orange?style=for-the-badge">
  <img alt="Bun: 1.5.0" src="https://img.shields.io/badge/bun-1.5.0-14151A?style=for-the-badge&logo=bun">
  <img alt="TypeScript: 6.0.3" src="https://img.shields.io/badge/TypeScript-6.0.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white">
  <img alt="Astro: 7" src="https://img.shields.io/badge/astro-7-FF5D01?style=for-the-badge&logo=astro&logoColor=white">
</p>

> [!NOTE]
> **Artificial intelligence.** Thornwall is built with artificial intelligence and encourages its conscious and responsible use. AI-assisted development is accepted and encouraged as long as it is done with understanding: contributors must be able to explain, test and maintain everything they submit, and must follow the project contributing guidelines (CONTRIBUTING.md) and secure development guidelines (SECURITY.md). AI tools support engineering judgment, they do not replace it: every contribution remains the responsibility of its author for correctness, security and license compliance, and must include design, review, testing and documentation. Contributors who have not yet learned software and AI engineering fundamentals are asked to learn them before contributing; submissions that skip these practices do not meet the bar for this project.

# thornwall-docs

Public Apache-2.0 Thornwall documentation website and static Scalar OpenAPI
reference pages. The site is built with Astro and Tailwind CSS, outputs static
files, and publishes complete SEO and GEO metadata, `llms.txt`, sitemap and
robots directives.

## Status

- Bootstrap skeleton, Alpha internal line, version `0.1.0`, branch `alpha-0.x`,
  first pre-release tag `alpha-0.1.0`.
- The repository currently contains the Astro static site configuration,
  branded base layout, landing page, static Scalar API reference placeholder,
  valid placeholder OpenAPI 3.1 contract, build/link scripts, TypeScript tests
  run with Bun and CI.
- Full documentation content, the generated OpenAPI pipeline and Cloudflare
  Pages release artifact are planned for the upcoming documentation milestones.
- Dependencies are pinned to exact versions in `package.json` and `bun.lock`.

## Repository layout

```text
astro.config.ts         Astro static configuration (Tailwind Vite plugin, sitemap)
package.json            Exact pinned dependencies and scripts
bun.lock                Exact dependency lockfile
src/pages/              Astro pages (landing and api-reference)
src/layouts/            Shared branded layout with SEO and JSON-LD metadata
src/components/         Reusable Astro components (JSON-LD)
src/styles/             Tailwind CSS entry and brand theme variables
public/                 Static assets, favicon, brand logos, OpenAPI spec, llms.txt, robots.txt
public/openapi/         Published OpenAPI 3.1 contract documents
scripts/                TypeScript build, API docs preparation, link and policy scripts
tests/                  TypeScript tests run with Bun
release/versions.toml   Bump-only SemVer release manifest
assets/brand/           Thornwall light and dark logos
.github/workflows/      CI workflow
```

## Getting started

Prerequisites: Bun 1.5.0 or newer.

```bash
bun install --frozen-lockfile
bun run dev       # local development server
bun run build     # prepare API assets and build static dist/
bun run preview   # preview the static build
```

## Tests and checks

```bash
bun test
bun run lint:links
bun run lint:dash
bun run lint:spdx
bun run check
bun run build
./scripts/java-scan
./scripts/validate-branches alpha-0.x
```

CI runs these checks in `.github/workflows/ci.yml`. Runners use the repository
variable `CI_RUNNER` when configured for self-hosted infrastructure and fall
back to GitHub-hosted `ubuntu-latest` otherwise.

## Documentation

- Site pages: `/` and `/api-reference/`.
- API contract placeholder: `/openapi/thornwall-api-3.1.json`.
- Agent navigation summary: `/llms.txt`.
- Repository changes are recorded in [CHANGELOG.md](CHANGELOG.md).

## License

Apache-2.0. See [LICENSE](LICENSE) and [LICENSES/Apache-2.0.txt](LICENSES/Apache-2.0.txt).

## Contributing and security

- Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.
- Report vulnerabilities privately as described in [SECURITY.md](SECURITY.md).
