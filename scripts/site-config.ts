// SPDX-License-Identifier: Apache-2.0
// Shared site URL configuration for the static documentation build.
// Override with the SITE_URL environment variable before production release.
export const SITE_URL: string = process.env.SITE_URL || "https://docs.thornwall.dev";
export const SITE_NAME: string = "Thornwall Documentation";
export const SITE_DESCRIPTION: string =
  "Public Thornwall documentation, architecture guides and static API reference.";
