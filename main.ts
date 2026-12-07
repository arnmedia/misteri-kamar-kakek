import { chmodSync, copyFileSync, existsSync, lstatSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const SCORER_CAPS: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyDirectoryReadable(sourceDir: string, destDir: string): void {
  mkdirSync(destDir, { recursive: true });
  chmodSafe(destDir, 0o755);

  const entries = readdirSync(sourceDir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue;
    const srcPath = join(sourceDir, entry.name);
    const dstPath = join(destDir, entry.name);
    const stats = lstatSync(srcPath);

    if (stats.isDirectory()) {
      copyDirectoryReadable(srcPath, dstPath);
    } else if (stats.isFile()) {
      copyFileSync(srcPath, dstPath);
      chmodSafe(dstPath, 0o644);
    }
  }
}

function chmodSafe(targetPath: string, mode: number): void {
  try {
    chmodSync(targetPath, mode);
  } catch {
    // Non-POSIX filesystems ignore POSIX permission bits.
  }
}

mkdirSync(outputDir, { recursive: true });
copyDirectoryReadable(join(repoRoot, 'game'), join(outputDir, 'game'));

const screenshotsSrc = join(repoRoot, 'screenshots');
const screenshotsDst = join(outputDir, 'screenshots');
if (existsSync(screenshotsSrc)) {
  copyDirectoryReadable(screenshotsSrc, screenshotsDst);
} else {
  mkdirSync(screenshotsDst, { recursive: true });
  chmodSafe(screenshotsDst, 0o755);
}

try {
  const dossierJson = buildDossier(outputDir, SCORER_CAPS);
  const dossierPath = join(outputDir, 'dossier.json');
  writeFileSync(dossierPath, dossierJson, 'utf8');
  chmodSafe(dossierPath, 0o644);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`Dossier rejected (${err.limit ?? 'validation'}): ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
