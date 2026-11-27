import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const videoStudioDir = path.resolve(__dirname, '..');
const projectRoot = path.resolve(videoStudioDir, '..');
const publicDir = path.join(videoStudioDir, 'public');

function copyDirFiles(srcDir, dstDir, filterFn = () => true) {
  fs.mkdirSync(dstDir, { recursive: true });
  for (const name of fs.readdirSync(srcDir)) {
    if (!filterFn(name)) continue;
    const src = path.join(srcDir, name);
    const dst = path.join(dstDir, name);
    if (fs.statSync(src).isFile()) {
      fs.copyFileSync(src, dst);
    }
  }
}

copyDirFiles(
  path.join(projectRoot, 'assets', 'b-roll'),
  path.join(publicDir, 'b-roll'),
  (n) => /\.(png|jpe?g|webp)$/i.test(n)
);

fs.mkdirSync(path.join(publicDir, 'graphics'), { recursive: true });
fs.copyFileSync(
  path.join(projectRoot, 'assets', 'graphics', 'host_huyk_sticker.png'),
  path.join(publicDir, 'graphics', 'host_huyk_sticker.png')
);

fs.mkdirSync(path.join(publicDir, 'outro'), { recursive: true });
fs.copyFileSync(
  path.join(projectRoot, 'assets', 'outro', 'host_huyk_outro.png'),
  path.join(publicDir, 'outro', 'host_huyk_outro.png')
);

fs.mkdirSync(path.join(publicDir, 'audio'), { recursive: true });
for (const wavName of ['audio_mix_master.wav', 'sfx_boing.wav']) {
  const src = path.join(projectRoot, 'assets', 'audio', wavName);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(publicDir, 'audio', wavName));
  }
}

console.log('Synced canonical assets into video-studio/public/ successfully.');
