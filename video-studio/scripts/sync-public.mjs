import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const videoStudioDir = path.resolve(__dirname, '..');
const projectRoot = path.resolve(videoStudioDir, '..');
const publicDir = path.join(videoStudioDir, 'public');

function copyIfChanged(src, dst) {
  if (!fs.existsSync(src)) return false;
  const srcStat = fs.statSync(src);
  if (fs.existsSync(dst)) {
    const dstStat = fs.statSync(dst);
    if (dstStat.size === srcStat.size && dstStat.mtimeMs >= srcStat.mtimeMs) {
      return false;
    }
  }
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst);
  return true;
}

function copyDirFiles(srcDir, dstDir, filterFn = () => true) {
  fs.mkdirSync(dstDir, { recursive: true });
  for (const name of fs.readdirSync(srcDir)) {
    if (!filterFn(name)) continue;
    const src = path.join(srcDir, name);
    const dst = path.join(dstDir, name);
    if (fs.statSync(src).isFile()) {
      copyIfChanged(src, dst);
    }
  }
}

copyDirFiles(
  path.join(projectRoot, 'assets', 'b-roll'),
  path.join(publicDir, 'b-roll'),
  (n) => /\.(png|jpe?g|webp)$/i.test(n) || /^vid_\d+.*\.mp4$/i.test(n) || n === 'huyk_paced_video_only.mp4'
);

fs.mkdirSync(path.join(publicDir, 'graphics'), { recursive: true });
copyIfChanged(
  path.join(projectRoot, 'assets', 'graphics', 'host_huyk_sticker.png'),
  path.join(publicDir, 'graphics', 'host_huyk_sticker.png')
);

fs.mkdirSync(path.join(publicDir, 'outro'), { recursive: true });
copyIfChanged(
  path.join(projectRoot, 'assets', 'outro', 'host_huyk_outro.png'),
  path.join(publicDir, 'outro', 'host_huyk_outro.png')
);
copyIfChanged(
  path.join(projectRoot, 'assets', 'outro', 'signature_outro_real_huyk.mp4'),
  path.join(publicDir, 'outro', 'signature_outro_real_huyk.mp4')
);

fs.mkdirSync(path.join(publicDir, 'audio'), { recursive: true });
for (const wavName of ['audio_mix_master.wav', 'audio_mix_v2.wav', 'audio_mix_v3.wav', 'sfx_boing.wav']) {
  copyIfChanged(
    path.join(projectRoot, 'assets', 'audio', wavName),
    path.join(publicDir, 'audio', wavName)
  );
}

console.log('Synced canonical assets into video-studio/public/ successfully.');
