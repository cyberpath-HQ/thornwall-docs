# Changelog

All notable changes to `thornwall-docs` are documented in this file.
Versions follow bump-only semantic versioning with monotonically increasing counters.

## [0.1.0] - 2026-12-31

### Added

- Initial bootstrap skeleton for the public Apache-2.0 Thornwall
  documentation and static Scalar API reference site.
- Astro static site configuration with Tailwind CSS via the Vite plugin and
  sitemap integration, with TypeScript sources and Bun as package manager and
  script runner.
- Branded base layout with SEO, GEO, Open Graph, Twitter and JSON-LD metadata,
  brand logo assets, favicons and icon assets.
- Minimal landing page and static Scalar API reference placeholder backed by a
  valid placeholder OpenAPI 3.1 contract.
- Generated `llms.txt` and `robots.txt` build script, internal link checker,
  TypeScript tests run with Bun and repository policy scripts.
- Release manifest at `0.1.0`, Apache-2.0 licensing, brand assets and CI
  workflow.

### Benchmarks

No performance-sensitive paths exist in the bootstrap skeleton; static bundle
budget and Lighthouse checks start when documentation content is added.

[0.1.0]: https://github.com/cyberpath-hq/thornwall-docs/releases/tag/alpha-0.1.0
