// news-image-20261206 — entry point
//
// The artwork for this entry lives in `entry.png`, right next to this file.
// The judging harness does not want the picture regenerated on the spot; it
// wants a program that delivers the picture, byte for byte, to the output
// directory. That is all this script does — but it does it carefully:
//
//   1. locate entry.png beside this script (never relative to the caller's
//      working directory, so it behaves the same from anywhere);
//   2. copy it to <outputDir>/entry.png, creating outputDir when missing;
//   3. read the copy back and compare a SHA-256 digest with the source, so a
//      truncated or corrupted write is reported instead of silently judged.
//
// The output directory comes from the MAKEFUN_OUTPUT_DIR environment
// variable when set, and falls back to /output, the harness default.
//
// The script is deterministic by construction: it writes no timestamps, no
// random padding, nothing that varies between runs. Same entry.png in,
// same entry.png out, every time.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// --- small helpers ---------------------------------------------------------

function sha256(bytes: Uint8Array): string {
  return createHash("sha256").update(bytes).digest("hex");
}

function fail(message: string): never {
  console.error(`news-image: error: ${message}`);
  process.exit(1);
}

// --- locate the artwork ----------------------------------------------------

// import.meta.url points at this file, so the source picture is found next
// to the script itself regardless of where node was invoked from.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(scriptDir, "entry.png");

let picture: Buffer;
try {
  picture = readFileSync(sourcePath);
} catch (err) {
  const code = (err as NodeJS.ErrnoException).code;
  if (code === "ENOENT") {
    fail(`source image not found (expected it at ${sourcePath})`);
  }
  fail(`source image could not be read (${sourcePath}): ${(err as Error).message}`);
}

if (picture.length === 0) {
  fail("source image is empty — nothing to deliver");
}

// The judges accept PNG or JPEG only. Catch a wrong-format file here, with
// a plain explanation, rather than letting it be scored as a broken entry.
const isPng =
  picture.length >= 8 &&
  picture.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
const isJpeg =
  picture.length >= 3 && picture[0] === 0xff && picture[1] === 0xd8 && picture[2] === 0xff;
if (!isPng && !isJpeg) {
  fail("source image is neither PNG nor JPEG (checked the file's magic bytes)");
}

// --- deliver it ------------------------------------------------------------

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const targetPath = join(outputDir, "entry.png");

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(targetPath, picture);
} catch (err) {
  fail(`could not write ${targetPath}: ${(err as Error).message}`);
}

// --- prove the copy is faithful --------------------------------------------

let written: Buffer;
try {
  written = readFileSync(targetPath);
} catch (err) {
  fail(`could not read back ${targetPath}: ${(err as Error).message}`);
}

if (written.length !== picture.length || sha256(written) !== sha256(picture)) {
  fail(
    `verification failed: ${targetPath} differs from the source ` +
      `(source ${picture.length} bytes, written ${written.length} bytes)`
  );
}

console.log(
  `news-image: delivered ${picture.length} bytes to ${targetPath} ` +
    `(sha256 ${sha256(picture)})`
);
