import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const androidResDir = path.join(root, 'android', 'app', 'src', 'main', 'res');
const manifestPath = path.join(
  root,
  'android',
  'app',
  'src',
  'main',
  'AndroidManifest.xml',
);
const stringsPath = path.join(androidResDir, 'values', 'strings.xml');
const bgColorPath = path.join(
  androidResDir,
  'values',
  'ic_launcher_background.xml',
);
const iconAny = path.join(root, 'public', 'pwa-512x512.png');
const iconMaskable = path.join(root, 'public', 'pwa-maskable-512x512.png');

if (fs.existsSync(stringsPath)) {
  let stringsXml = fs.readFileSync(stringsPath, 'utf8');
  stringsXml = stringsXml.replace(
    /<string name="app_name">.*?<\/string>/,
    '<string name="app_name">أرقامي</string>',
  );
  stringsXml = stringsXml.replace(
    /<string name="title_activity_main">.*?<\/string>/,
    '<string name="title_activity_main">أرقامي</string>',
  );
  fs.writeFileSync(stringsPath, stringsXml, 'utf8');
  console.log('Updated Android app_name in strings.xml');
}

if (fs.existsSync(manifestPath)) {
  let manifestXml = fs.readFileSync(manifestPath, 'utf8');
  if (!manifestXml.includes('android.intent.action.TTS_SERVICE')) {
    const queriesBlock = `    <queries>\n        <intent>\n            <action android:name="android.intent.action.TTS_SERVICE" />\n        </intent>\n    </queries>\n</manifest>`;
    manifestXml = manifestXml.replace('</manifest>', queriesBlock);
    fs.writeFileSync(manifestPath, manifestXml, 'utf8');
    console.log('Added Android 11+ TTS_SERVICE <queries> to AndroidManifest.xml');
  }
}

fs.mkdirSync(path.dirname(bgColorPath), { recursive: true });
fs.writeFileSync(
  bgColorPath,
  `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#FAF7F0</color>\n</resources>\n`,
  'utf8',
);

const mipmapSizes = [
  { dir: 'mipmap-mdpi', launcher: 48, foreground: 108 },
  { dir: 'mipmap-hdpi', launcher: 72, foreground: 162 },
  { dir: 'mipmap-xhdpi', launcher: 96, foreground: 216 },
  { dir: 'mipmap-xxhdpi', launcher: 144, foreground: 324 },
  { dir: 'mipmap-xxxhdpi', launcher: 192, foreground: 432 },
];

const hasConvert = (() => {
  try {
    execFileSync('convert', ['-version'], { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
})();

if (hasConvert && fs.existsSync(iconAny) && fs.existsSync(iconMaskable)) {
  for (const { dir, launcher, foreground } of mipmapSizes) {
    const outDir = path.join(androidResDir, dir);
    fs.mkdirSync(outDir, { recursive: true });

    execFileSync('convert', [
      iconAny,
      '-resize',
      `${launcher}x${launcher}!`,
      '-strip',
      path.join(outDir, 'ic_launcher.png'),
    ]);
    execFileSync('convert', [
      iconAny,
      '-resize',
      `${launcher}x${launcher}!`,
      '-strip',
      path.join(outDir, 'ic_launcher_round.png'),
    ]);
    execFileSync('convert', [
      iconMaskable,
      '-resize',
      `${foreground}x${foreground}!`,
      '-strip',
      path.join(outDir, 'ic_launcher_foreground.png'),
    ]);
  }
  console.log('Generated Android launcher icons in all mipmap densities');
} else {
  console.warn(
    'Skipping launcher icon resizing (convert missing or source icons absent)',
  );
}
