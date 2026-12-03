// Renders the link-preview card and the home-screen icon into public/.
//
//   npm run og
//
// Both are captured with headless Chrome, so the card uses the site's own
// fonts. Set CHROME to point at another Chrome or Chromium binary if it isn't
// in the default macOS location.
//
// - public/og.png (1200×630) from scripts/og.html. Edit the copy there.
// - public/apple-touch-icon.png (180×180): the favicon mark on the page colour.
import { execFileSync } from 'node:child_process';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const profile = await mkdtemp(join(tmpdir(), 'og-chrome-'));

function capture(url, out, width, height) {
  execFileSync(
    chrome,
    [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--allow-file-access-from-files',
      `--user-data-dir=${profile}`,
      '--force-device-scale-factor=1',
      `--window-size=${width},${height}`,
      '--virtual-time-budget=3000',
      `--screenshot=${out}`,
      url,
    ],
    { stdio: 'ignore', timeout: 60_000 },
  );
}

// iOS rounds the corners itself, so the icon is a full square.
const icon = `<!doctype html><html><body style="margin:0">
<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 32 32" style="display:block">
  <rect width="32" height="32" fill="#f4f3ef"/>
  <g transform="translate(4 4) scale(0.75)">
    <rect x="6" y="6" width="20" height="20" rx="2" fill="#1a1a1a"/>
    <circle cx="24" cy="24" r="5" fill="#0f7b54"/>
  </g>
</svg></body></html>`;

try {
  capture(pathToFileURL(join(root, 'scripts', 'og.html')).href, join(root, 'public', 'og.png'), 1200, 630);
  const iconPage = join(profile, 'icon.html');
  await writeFile(iconPage, icon);
  capture(pathToFileURL(iconPage).href, join(root, 'public', 'apple-touch-icon.png'), 180, 180);
} finally {
  await rm(profile, { recursive: true, force: true });
}

console.log('Wrote public/og.png and public/apple-touch-icon.png');
