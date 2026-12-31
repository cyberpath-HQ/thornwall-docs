// SPDX-License-Identifier: Apache-2.0
// Thin wrappers around node:fs/promises shared by scripts and tests.
import type { Dirent } from "node:fs";
import {
  mkdir as fsMkdir,
  readFile as fsReadFile,
  readdir as fsReaddir,
  writeFile as fsWriteFile,
  copyFile as fsCopyFile,
  cp as fsCp,
} from "node:fs/promises";

export const mkdir = fsMkdir;
export const readFile = fsReadFile;
export const readdir = fsReaddir;
export const writeFile = fsWriteFile;
export const copyFile = fsCopyFile;
export const cpFile = fsCp;

export type { Dirent };
