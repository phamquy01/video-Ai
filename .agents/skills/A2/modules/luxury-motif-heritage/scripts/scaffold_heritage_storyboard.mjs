#!/usr/bin/env node
/**
 * scaffold_heritage_storyboard.mjs
 *
 * Zero-dependency CLI to:
 *   1) Scaffold an 8-scene luxury-motif-heritage storyboard JSON from an .srt subtitle file
 *   2) Strictly validate any HeritageStoryboard JSON against all 8 scene schemas
 *
 * Usage:
 *   node scaffold_heritage_storyboard.mjs --from-srt input.srt --out storyboard.json [--title "Title"] [--origin-year 1974] [--comeback-year 2024] [--motif teardrop] [--safe-zone classic_12pct] [--disclaimer-sec 10]
 *   node scaffold_heritage_storyboard.mjs --validate storyboard.json
 */

import fs from 'node:fs';
import path from 'node:path';

const VALID_SCENE_TYPES = new Set([
  'split_horizon_hook',
  'archival_press_card',
  'svg_motif_outline_reveal',
  'element_to_gold_morph',
  'quadrant_trait_showcase',
  'framed_era_counter',
  'encore_hero_lockup',
  'copyright_disclaimer_slate',
]);

const VALID_MOTIF_PRESETS = new Set([
  'teardrop',
  'heart',
  'clover_quatrefoil',
  'oval_link',
  'diamond_marquise',
  'serpent_drop',
  'custom',
]);

const VALID_SAFE_ZONES = new Set(['classic_12pct', 'reels_safe_22pct']);

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i += 1) {
    const token = argv[i];
    if (!token.startsWith('--')) continue;
    const key = token.slice(2);
    const next = argv[i + 1];
    if (next !== undefined && !next.startsWith('--')) {
      args[key] = next;
      i += 1;
    } else {
      args[key] = true;
    }
  }
  return args;
}

function parseSrtTimestamp(raw) {
  const m = raw.trim().match(/^(\d{2}):(\d{2}):(\d{2})[,.](\d{3})$/);
  if (!m) {
    throw new Error(`Invalid SRT timestamp: "${raw}"`);
  }
  const hh = Number(m[1]);
  const mm = Number(m[2]);
  const ss = Number(m[3]);
  const ms = Number(m[4]);
  return Number((hh * 3600 + mm * 60 + ss + ms / 1000).toFixed(3));
}

function splitBalancedLines(text, maxChars = 30) {
  const clean = text.replace(/\r?\n/g, ' ').replace(/\s+/g, ' ').trim();
  if (!clean) return [''];
  if (clean.length <= maxChars) return [clean];

  const words = clean.split(' ');
  const mid = Math.ceil(clean.length / 2);
  let bestSplit = Math.max(1, Math.floor(words.length / 2));
  let bestDiff = Infinity;
  let running = 0;

  for (let i = 0; i < words.length - 1; i += 1) {
    running += words[i].length + (i > 0 ? 1 : 0);
    const diff = Math.abs(running - mid);
    if (diff < bestDiff) {
      bestDiff = diff;
      bestSplit = i + 1;
    }
  }

  return [
    words.slice(0, bestSplit).join(' '),
    words.slice(bestSplit).join(' '),
  ];
}

function parseSrtFile(srtContent) {
  const normalized = srtContent.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').trim();
  if (!normalized) {
    throw new Error('SRT file is empty.');
  }

  const blocks = normalized.split(/\n{2,}/);
  const cues = [];

  for (const block of blocks) {
    const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
    if (lines.length < 2) continue;

    const timingLineIdx = lines[0].includes('-->') ? 0 : 1;
    const timingLine = lines[timingLineIdx];
    if (!timingLine || !timingLine.includes('-->')) continue;

    const [startRaw, endRaw] = timingLine.split('-->').map((s) => s.trim().split(' ')[0]);
    const startSec = parseSrtTimestamp(startRaw);
    const endSec = parseSrtTimestamp(endRaw);
    const rawText = lines.slice(timingLineIdx + 1).join(' ');
    if (endSec > startSec && rawText) {
      cues.push({
        startSec,
        endSec,
        lines: splitBalancedLines(rawText),
      });
    }
  }

  if (cues.length === 0) {
    throw new Error('No valid subtitle cues found in SRT file.');
  }
  return cues;
}

function r2(n) {
  return Number(n.toFixed(2));
}

function detectDisclaimerStart(cues, totalSec, fallbackSec) {
  for (let i = Math.floor(cues.length * 0.55); i < cues.length; i += 1) {
    const joined = cues[i].lines.join(' ').toLowerCase();
    if (
      joined.includes('copyright') ||
      joined.includes('bản quyền') ||
      joined.includes('counterfeit') ||
      joined.includes('chính hãng') ||
      joined.includes('authorized') ||
      joined.includes('disclaimer')
    ) {
      return Math.max(20, r2(cues[i].startSec - 0.35));
    }
  }
  const boundedFallback = Math.min(Math.max(4, fallbackSec), totalSec * 0.34);
  return r2(Math.max(22, totalSec - boundedFallback));
}

function buildScaffoldStoryboard(opts) {
  const { cues, title, originYear, comebackYear, motifPreset, safeZoneMode, fallbackDisclaimerSec } = opts;
  const durationSec = r2(Math.max(32, cues[cues.length - 1].endSec + 0.25));
  const disclaimerStart = detectDisclaimerStart(cues, durationSec, fallbackDisclaimerSec);
  const storySpan = r2(disclaimerStart);
  const eraDelta = Math.max(1, comebackYear - originYear);

  // Canonical reference weights matching the 48.6s Teardrop masterpiece (sums to 1.00 of story span)
  const weights = [0.2106, 0.1155, 0.2228, 0.1467, 0.0815, 0.1141, 0.1088];
  const cursorPoints = [0];
  let acc = 0;
  for (let i = 0; i < weights.length - 1; i += 1) {
    acc += storySpan * weights[i];
    cursorPoints.push(r2(acc));
  }
  cursorPoints.push(disclaimerStart);

  const [t0, t1, t2, t3, t4, t5, t6, t7] = cursorPoints;

  return {
    meta: {
      title,
      width: 1080,
      height: 1920,
      fps: 30,
      durationSec,
      safeZoneMode,
      sfxBasePath: 'heritage-sfx',
      bgmVolumeDb: -22,
      channelWatermark: 'HUYK · VIỄN CHÍ BẢO',
    },
    audio: {
      bgmPath: 'heritage-sfx/chamber_strings_bed.wav',
      stopBgmOnDisclaimer: true,
      bgmFadeOutSec: 0.35,
    },
    scenes: [
      {
        id: 'scene-01-split-hook',
        type: 'split_horizon_hook',
        startSec: t0,
        endSec: t1,
        kicker: 'DID YOU KNOW?',
        heroTitle: 'ICONIC DESIGN',
        heroItalicSub: 'heritage silhouette',
        straddleYear: String(originYear),
        straddleRevealSec: r2(t0 + (t1 - t0) * 0.74),
        splitRatioY: 0.445,
        topMedia: {
          captionHint: 'Editorial close-up wearing the piece',
          objectPosition: '50% 48%',
        },
        bottomMedia: {
          captionHint: 'Lip-synced host at workbench',
          objectPosition: '50% 24%',
        },
      },
      {
        id: 'scene-02-archival-press',
        type: 'archival_press_card',
        startSec: t1,
        endSec: t2,
        kicker: 'THAT YEAR',
        cardMasthead: 'THE MAISON ARCHIVE',
        cardSubhead: `NEW YORK · ${originYear}`,
        cardHeadline: 'A NEW CREATIVE ERA BEGINS',
        cardColumns: [
          `In ${originYear}, a sculpted new collection stripped away ornate convention in favor of organic sensual simplicity.`,
          'Critics celebrated the sculptural balance between tactile precious metal and human movement.',
        ],
        cardTiltDeg: 2.2,
        subjectName: 'ICONIC DESIGNER',
        subjectItalicAction: 'unveils the collection',
        subjectRevealSec: r2(t1 + (t2 - t1) * 0.34),
      },
      {
        id: 'scene-03-svg-motif',
        type: 'svg_motif_outline_reveal',
        startSec: t2,
        endSec: t3,
        motifPreset,
        traits: [
          { text: 'NATURE', highlight: false, revealSec: r2(t2 + 0.4) },
          { text: 'MINIMAL', highlight: true, revealSec: r2(t2 + 1.55) },
          { text: 'REFINED', highlight: false, revealSec: r2(t2 + 2.85) },
        ],
        drawStartSec: r2(t2 + 1.0),
        drawEndSec: r2(t2 + (t3 - t2) * 0.65),
        phaseSplitSec: r2(t2 + (t3 - t2) * 0.66),
        finalTitle: 'THE SIGNATURE',
        finalItalicSub: 'motif',
      },
      {
        id: 'scene-04-element-morph',
        type: 'element_to_gold_morph',
        startSec: t3,
        endSec: t4,
        backdropTone: 'midnight_hydro',
        headline: 'ONE SINGLE ELEMENT',
        italicBefore: 'from nature',
        italicAfter: 'became gold',
        morphStartSec: r2(t3 + (t4 - t3) * 0.72),
        morphDurationSec: 0.85,
        elementKind: 'water_drop',
      },
      {
        id: 'scene-05-quadrant-dna',
        type: 'quadrant_trait_showcase',
        startSec: t4,
        endSec: t5,
        quadrants: [
          {
            position: 'top_left',
            text: 'SIMPLE',
            tone: 'white',
            revealSec: r2(t4 + 0.1),
          },
          {
            position: 'top_right',
            text: 'ELEGANT',
            tone: 'cream',
            revealSec: r2(t4 + (t5 - t4) * 0.25),
          },
          {
            position: 'bottom_left',
            text: 'FLUID',
            tone: 'white',
            revealSec: r2(t4 + (t5 - t4) * 0.5),
          },
          {
            position: 'bottom_right',
            text: 'GRACEFUL',
            tone: 'cream',
            revealSec: r2(t4 + (t5 - t4) * 0.72),
          },
        ],
      },
      {
        id: 'scene-06-era-odometer',
        type: 'framed_era_counter',
        startSec: t5,
        endSec: t6,
        entryFlash: true,
        originYear,
        targetYear: comebackYear,
        rollStartSec: r2(t5 + 0.15),
        rollDurationSec: r2(Math.min(2.1, (t6 - t5) * 0.52)),
        kickerLabel: `${eraDelta} YEARS LATER`,
        italicComeback: 'a striking comeback',
      },
      {
        id: 'scene-07-encore-lockup',
        type: 'encore_hero_lockup',
        startSec: t6,
        endSec: t7,
        entryFlash: true,
        headlineTop: 'MORE SOUGHT-AFTER',
        headlineBottom: 'THAN EVER',
        signatureText: 'HUYK · VIỄN CHÍ BẢO',
      },
      {
        id: 'scene-08-copyright-notice',
        type: 'copyright_disclaimer_slate',
        startSec: t7,
        endSec: durationSec,
        muteBgm: true,
        badgeLabel: 'COPYRIGHT NOTICE',
        hostMedia: {
          captionHint: 'Fullscreen host calm disclaimer',
          objectPosition: '50% 34%',
        },
      },
    ],
    subtitles: cues,
  };
}

function validateStoryboard(data) {
  const errors = [];
  const warnings = [];

  if (!data || typeof data !== 'object') {
    return { errors: ['Storyboard root must be a JSON object.'], warnings };
  }

  // Validate meta
  const { meta, scenes, subtitles } = data;
  if (!meta || typeof meta !== 'object') {
    errors.push('Missing `meta` object.');
  } else {
    if (meta.width !== 1080 || meta.height !== 1920) {
      warnings.push(`Expected 1080x1920 vertical dimensions; got ${meta.width}x${meta.height}.`);
    }
    if (typeof meta.fps !== 'number' || meta.fps <= 0) {
      errors.push('`meta.fps` must be a positive number (recommended 30).');
    }
    if (typeof meta.durationSec !== 'number' || meta.durationSec <= 0) {
      errors.push('`meta.durationSec` must be a positive number.');
    }
    if (meta.safeZoneMode && !VALID_SAFE_ZONES.has(meta.safeZoneMode)) {
      errors.push(`Invalid meta.safeZoneMode "${meta.safeZoneMode}". Expected classic_12pct or reels_safe_22pct.`);
    }
  }

  // Validate scenes
  if (!Array.isArray(scenes) || scenes.length === 0) {
    errors.push('`scenes` must be a non-empty array.');
  } else {
    let prevEnd = -Infinity;
    const seenIds = new Set();

    scenes.forEach((scene, idx) => {
      const tag = `scenes[${idx}] (${scene?.id ?? 'no-id'})`;
      if (!scene || typeof scene !== 'object') {
        errors.push(`${tag}: must be an object.`);
        return;
      }
      if (!scene.id || typeof scene.id !== 'string') {
        errors.push(`${tag}: missing string \`id\`.`);
      } else if (seenIds.has(scene.id)) {
        errors.push(`${tag}: duplicate scene id "${scene.id}".`);
      } else {
        seenIds.add(scene.id);
      }

      if (!VALID_SCENE_TYPES.has(scene.type)) {
        errors.push(`${tag}: unknown scene type "${scene.type}".`);
        return;
      }
      if (typeof scene.startSec !== 'number' || typeof scene.endSec !== 'number') {
        errors.push(`${tag}: startSec and endSec must be numbers.`);
        return;
      }
      if (scene.endSec <= scene.startSec) {
        errors.push(`${tag}: endSec (${scene.endSec}) must be greater than startSec (${scene.startSec}).`);
      }
      if (scene.startSec < prevEnd - 0.02) {
        errors.push(`${tag}: overlaps previous scene (startSec ${scene.startSec} < prevEnd ${prevEnd}).`);
      }
      if (meta && typeof meta.durationSec === 'number' && scene.endSec > meta.durationSec + 0.05) {
        errors.push(`${tag}: endSec (${scene.endSec}) exceeds meta.durationSec (${meta.durationSec}).`);
      }
      prevEnd = scene.endSec;

      // Template-specific validations
      switch (scene.type) {
        case 'split_horizon_hook':
          if (!scene.heroTitle) errors.push(`${tag}: requires \`heroTitle\`.`);
          if (!scene.straddleYear) errors.push(`${tag}: requires \`straddleYear\`.`);
          if (typeof scene.straddleRevealSec !== 'number') {
            errors.push(`${tag}: requires numeric \`straddleRevealSec\`.`);
          }
          if (
            typeof scene.splitRatioY === 'number' &&
            (scene.splitRatioY < 0.25 || scene.splitRatioY > 0.7)
          ) {
            errors.push(`${tag}: \`splitRatioY\` (${scene.splitRatioY}) should stay between 0.25 and 0.70.`);
          }
          break;

        case 'archival_press_card':
          if (!scene.subjectName) errors.push(`${tag}: requires \`subjectName\`.`);
          if (!scene.cardImageSrc && !scene.cardMasthead) {
            warnings.push(`${tag}: neither cardImageSrc nor cardMasthead provided; procedural default masthead will render.`);
          }
          break;

        case 'svg_motif_outline_reveal':
          if (!VALID_MOTIF_PRESETS.has(scene.motifPreset)) {
            errors.push(`${tag}: invalid \`motifPreset\` "${scene.motifPreset}".`);
          }
          if (scene.motifPreset === 'custom' && !scene.customSvgPath) {
            errors.push(`${tag}: \`motifPreset: "custom"\` requires \`customSvgPath\`.`);
          }
          if (!Array.isArray(scene.traits) || scene.traits.length === 0) {
            errors.push(`${tag}: requires non-empty \`traits\` array.`);
          }
          if (
            typeof scene.drawStartSec !== 'number' ||
            typeof scene.drawEndSec !== 'number' ||
            scene.drawEndSec <= scene.drawStartSec
          ) {
            errors.push(`${tag}: requires drawEndSec > drawStartSec.`);
          }
          break;

        case 'element_to_gold_morph':
          if (!scene.headline) errors.push(`${tag}: requires \`headline\`.`);
          if (!scene.italicAfter) errors.push(`${tag}: requires \`italicAfter\`.`);
          if (typeof scene.morphStartSec !== 'number') {
            errors.push(`${tag}: requires numeric \`morphStartSec\`.`);
          }
          break;

        case 'quadrant_trait_showcase':
          if (!Array.isArray(scene.quadrants) || scene.quadrants.length !== 4) {
            errors.push(`${tag}: \`quadrants\` should contain exactly 4 corner callouts.`);
          }
          break;

        case 'framed_era_counter':
          if (typeof scene.originYear !== 'number' || typeof scene.targetYear !== 'number') {
            errors.push(`${tag}: requires numeric \`originYear\` and \`targetYear\`.`);
          } else if (scene.targetYear < scene.originYear) {
            errors.push(`${tag}: targetYear (${scene.targetYear}) must be >= originYear (${scene.originYear}).`);
          }
          if (!scene.kickerLabel) errors.push(`${tag}: requires \`kickerLabel\`.`);
          break;

        case 'encore_hero_lockup':
          if (!scene.headlineTop || !scene.headlineBottom) {
            errors.push(`${tag}: requires \`headlineTop\` and \`headlineBottom\`.`);
          }
          break;

        case 'copyright_disclaimer_slate':
          if (!scene.badgeLabel) errors.push(`${tag}: requires \`badgeLabel\`.`);
          break;
      }
    });
  }

  // Validate subtitles
  if (!Array.isArray(subtitles)) {
    errors.push('`subtitles` must be an array.');
  } else {
    subtitles.forEach((cue, i) => {
      if (typeof cue.startSec !== 'number' || typeof cue.endSec !== 'number' || cue.endSec <= cue.startSec) {
        errors.push(`subtitles[${i}]: invalid startSec/endSec bounds.`);
      }
      if (!Array.isArray(cue.lines) || cue.lines.length === 0) {
        errors.push(`subtitles[${i}]: \`lines\` must be a non-empty string array.`);
      }
    });
  }

  return { errors, warnings };
}

function main() {
  const args = parseArgs(process.argv);

  if (args.validate) {
    const targetPath = path.resolve(String(args.validate));
    if (!fs.existsSync(targetPath)) {
      console.error(`ERROR: File not found: ${targetPath}`);
      process.exit(1);
    }
    const parsed = JSON.parse(fs.readFileSync(targetPath, 'utf8'));
    const { errors, warnings } = validateStoryboard(parsed);
    if (warnings.length > 0) {
      console.warn('WARNINGS:');
      warnings.forEach((w) => console.warn(`  - ${w}`));
    }
    if (errors.length > 0) {
      console.error('INVALID STORYBOARD:');
      errors.forEach((e) => console.error(`  - ${e}`));
      process.exit(1);
    }
    console.log(
      `VALID: ${path.basename(targetPath)} | ${parsed.scenes.length} scenes | ${parsed.subtitles.length} subtitle cues | duration=${parsed.meta.durationSec}s | safeZone=${parsed.meta.safeZoneMode ?? 'classic_12pct'}`,
    );
    process.exit(0);
  }

  if (args['from-srt']) {
    const srtPath = path.resolve(String(args['from-srt']));
    if (!fs.existsSync(srtPath)) {
      console.error(`ERROR: SRT file not found: ${srtPath}`);
      process.exit(1);
    }
    const outPath = path.resolve(
      String(args.out || srtPath.replace(/\.srt$/i, '-heritage.json')),
    );
    const title = String(args.title || 'Luxury Motif Heritage Story');
    const originYear = Number(args['origin-year'] || 1974);
    const comebackYear = Number(args['comeback-year'] || 2024);
    const motifPreset = String(args.motif || 'teardrop');
    const safeZoneMode = String(args['safe-zone'] || 'classic_12pct');
    const fallbackDisclaimerSec = Number(args['disclaimer-sec'] || 10.5);

    if (!VALID_MOTIF_PRESETS.has(motifPreset)) {
      console.error(`ERROR: Invalid --motif "${motifPreset}".`);
      process.exit(1);
    }
    if (!VALID_SAFE_ZONES.has(safeZoneMode)) {
      console.error(`ERROR: Invalid --safe-zone "${safeZoneMode}".`);
      process.exit(1);
    }

    const cues = parseSrtFile(fs.readFileSync(srtPath, 'utf8'));
    const storyboard = buildScaffoldStoryboard({
      cues,
      title,
      originYear,
      comebackYear,
      motifPreset,
      safeZoneMode,
      fallbackDisclaimerSec,
    });

    const { errors } = validateStoryboard(storyboard);
    if (errors.length > 0) {
      console.error('Generated scaffold failed internal validation:');
      errors.forEach((e) => console.error(`  - ${e}`));
      process.exit(1);
    }

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, `${JSON.stringify(storyboard, null, 2)}\n`, 'utf8');
    console.log(
      `SCAFFOLDED: ${outPath} (${storyboard.scenes.length} scenes, ${cues.length} subtitle cues, ${storyboard.meta.durationSec}s)`,
    );
    process.exit(0);
  }

  console.error(
    'Usage:\n' +
      '  node scaffold_heritage_storyboard.mjs --from-srt <file.srt> --out <storyboard.json> [--origin-year 1974] [--comeback-year 2024] [--motif teardrop]\n' +
      '  node scaffold_heritage_storyboard.mjs --validate <storyboard.json>',
  );
  process.exit(1);
}

main();
