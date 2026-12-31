# Contributing

Thanks for contributing to the Thornwall public documentation.

## Ground rules

- Use ASCII hyphen-minus characters and keep files ASCII clean; `scripts/lint-dash`
  checks the repository.
- Keep commits atomic, focused and conventional, for example
  `fix(docs): correct installation link`.
- Every source file must carry an SPDX header with `Apache-2.0`.
- The site is built with Astro, Tailwind CSS and TypeScript, with Bun as the
  package manager and script runner.
- All internal links, SEO metadata and brand assets must stay valid.
- Add or update documentation, tests and the changelog with every change.
- Branch names follow the release model: `alpha-0.x`, `beta-0.x` and `1.x`.

## Workflow

1. Open a pull request against the `alpha-0.x` branch.
2. Ensure local checks pass: `bun test`, `bun run lint:links`,
   `./scripts/lint-dash`, `./scripts/java-scan`, `./scripts/check-spdx`,
   `bun run build` and `bun run check`.
3. Bump the version in `release/versions.toml` using bump-only SemVer and add
   the matching `CHANGELOG.md` entry.
4. Confirm you are authorized to contribute the content under Apache-2.0.

## Licensing

By contributing you agree that your contribution is licensed under the
Apache License 2.0 as described in `LICENSE`.
