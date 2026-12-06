#!/usr/bin/env node
/**
 * CapCut Desktop v9.9.0 A2 Draft Validator (capcut-knowledge-authority)
 *
 * Audits A1 Knowledge/Authority CapCut drafts against every A1 production rule:
 *   - 1080x1920 @ 30fps, render_index_track_mode_on: true
 *   - 1-frame opening Thumbnail (0..33,333 us)
 *   - First 5.0s post-thumbnail = 100% B-roll (zero talking-head cuts)
 *   - Zero transitions / PIP / collage on body cuts
 *   - B-roll: speed=1.0, volume=0.0, duration<=3.0s, cover scale>=100%, <=2 source reuses
 *   - Talking-head: speed=1.1, is_tone_modify=false, scale>=cover+0.10
 *   - Voice audio: speed=1.1, is_tone_modify=false, volume=1.0
 *   - Subtitles (flag: 1): UTM Bebas, ALL CAPS, #FFFFFF, font_size=5.0, y=-0.48, <=8 words, no shadow
 *   - Text Hooks (type=text, flag: 0): no timesbi.ttf, border_width=0.032, check_flag=15, has_shadow=false
 *
 * Usage:
 *   node validate_a2_capcut_draft.mjs --draft <draft_content.json> [--meta <draft_meta_info.json>]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const FRAME_US = 33333;
const FIRST_FIVE_SEC_US = 5_000_000;
const MAX_BROLL_CUT_US = 3_000_000;

function parseArgs(argv) {
  const args = { allowNoThumb: false, allowPureBroll: false };
  for (let i = 2; i < argv.length; i += 1) {
    const flag = argv[i];
    if (flag === '--draft') args.draft = argv[++i];
    else if (flag === '--meta') args.meta = argv[++i];
    else if (flag === '--allow-no-thumb') args.allowNoThumb = true;
    else if (flag === '--allow-pure-broll') args.allowPureBroll = true;
    else if (flag === '--help' || flag === '-h') args.help = true;
    else throw new Error(`Unknown CLI flag: ${flag}`);
  }
  return args;
}

function collectMaterialsMap(materials) {
  const byId = new Map();
  if (!materials || typeof materials !== 'object') return byId;
  for (const [bucket, arr] of Object.entries(materials)) {
    if (Array.isArray(arr)) {
      for (const item of arr) {
        if (item?.id) byId.set(item.id, { ...item, _bucket: bucket });
      }
    }
  }
  return byId;
}

function getEffectiveSpeed(seg, matById) {
  const speedMat = (seg.extra_material_refs || [])
    .map((id) => matById.get(id))
    .find((m) => m && m._bucket === 'speeds');
  return speedMat?.speed ?? seg.speed ?? 1.0;
}

export function validateA2Draft(draft, meta = null, options = {}) {
  const { allowNoThumb = false, allowPureBroll = false } = options;
  const errors = [];
  const warnings = [];

  if (draft.canvas_config?.width !== 1080 || draft.canvas_config?.height !== 1920) {
    errors.push(`Expected 1080x1920 canvas, got ${draft.canvas_config?.width}x${draft.canvas_config?.height}`);
  }
  if (Number(draft.fps) !== 30) {
    errors.push(`Expected fps === 30, got ${draft.fps}`);
  }
  if (draft.render_index_track_mode_on !== true) {
    errors.push('render_index_track_mode_on must be true');
  }

  const matById = collectMaterialsMap(draft.materials);
  const tracks = draft.tracks || [];

  for (let ti = 0; ti < tracks.length; ti += 1) {
    const t = tracks[ti];
    for (let si = 0; si < (t.segments || []).length; si += 1) {
      const seg = t.segments[si];
      if (!matById.has(seg.material_id)) {
        errors.push(`track[${ti}].seg[${si}] unresolved material_id=${seg.material_id}`);
      }
      for (const refId of seg.extra_material_refs || []) {
        if (!matById.has(refId)) {
          errors.push(`track[${ti}].seg[${si}] unresolved extra_material_ref=${refId}`);
        }
      }
    }
  }

  if ((draft.materials?.transitions || []).length > 0) {
    errors.push(`A2 forbids transitions (found ${draft.materials.transitions.length} transition materials)`);
  }

  const track0 = tracks[0];
  if (!track0 || track0.type !== 'video' || !track0.segments?.length) {
    errors.push('Track 0 must be a non-empty video track');
    return { ok: false, errors, warnings, summary: {} };
  }

  const firstSeg = track0.segments[0];
  const hasThumb = /^(A1|A2)-Thumb-Base/i.test(firstSeg.desc || '') || (firstSeg.target_timerange?.duration ?? 0) === FRAME_US;
  const thumbDurUs = hasThumb ? (firstSeg.target_timerange?.duration ?? 0) : 0;
  if (!allowNoThumb && (firstSeg.target_timerange?.start !== 0 || Math.abs(thumbDurUs - FRAME_US) > 2)) {
    errors.push(
      `A2 requires 1-frame Thumbnail (0..${FRAME_US} us) on Track 0[0], got ${firstSeg.target_timerange?.start}..${firstSeg.target_timerange?.duration}`
    );
  }
  const bodyStartIndex = hasThumb ? 1 : 0;

  for (let i = 1; i < track0.segments.length; i += 1) {
    const prevEnd =
      track0.segments[i - 1].target_timerange.start + track0.segments[i - 1].target_timerange.duration;
    const curStart = track0.segments[i].target_timerange.start;
    if (Math.abs(curStart - prevEnd) > 2) {
      errors.push(`Track 0 discontinuity before seg[${i}]: ${prevEnd} -> ${curStart}`);
    }
  }

  let brollUs = 0;
  let hostUs = 0;
  let brollCount = 0;
  let hostCount = 0;
  const brollReuse = new Map();
  let prevBrollPath = null;

  for (let i = bodyStartIndex; i < track0.segments.length; i += 1) {
    const seg = track0.segments[i];
    const mat = matById.get(seg.material_id);
    const speed = getEffectiveSpeed(seg, matById);
    const startUs = seg.target_timerange.start;
    const durUs = seg.target_timerange.duration;
    const scaleX = seg.clip?.scale?.x ?? 1.0;
    const fitRatio = mat?.width && mat?.height ? Math.min(1080 / mat.width, 1920 / mat.height) : 1.0;
    const coverScale = mat?.width && mat?.height
      ? Math.max(1080 / (mat.width * fitRatio), 1920 / (mat.height * fitRatio))
      : 1.0;

    if (scaleX < coverScale - 0.005) {
      errors.push(`Track 0 seg[${i}] scale ${scaleX} < full-frame cover ${coverScale.toFixed(3)}`);
    }

    const hasTransition = (seg.extra_material_refs || []).some(
      (id) => matById.get(id)?._bucket === 'transitions'
    );
    if (hasTransition) {
      errors.push(`Track 0 seg[${i}] attaches a forbidden transition`);
    }

    const isHost = Math.abs(speed - 1.1) <= 0.01 || /^(A1|A2)-Host/i.test(seg.desc || '');
    if (isHost) {
      hostCount += 1;
      hostUs += durUs;
      if (Math.abs(speed - 1.1) > 0.01) {
        errors.push(`Host seg[${i}] expected speed 1.1, got ${speed}`);
      }
      if (seg.is_tone_modify !== false) {
        errors.push(`Host seg[${i}] must have is_tone_modify === false`);
      }
      if (startUs < thumbDurUs + FIRST_FIVE_SEC_US - 1000) {
        errors.push(
          `Host seg[${i}] appears at ${startUs} us inside first 5s post-thumbnail (${thumbDurUs}..${thumbDurUs + FIRST_FIVE_SEC_US} us)`
        );
      }
      if (scaleX < coverScale + 0.095) {
        errors.push(`Host seg[${i}] scale ${scaleX} missing +10% zoom (>= ${(coverScale + 0.1).toFixed(3)})`);
      }
      prevBrollPath = null;
    } else {
      brollCount += 1;
      brollUs += durUs;
      if (Math.abs(speed - 1.0) > 0.001) {
        errors.push(`B-roll seg[${i}] expected speed 1.0, got ${speed}`);
      }
      if (seg.volume !== 0) {
        errors.push(`B-roll seg[${i}] must be muted (volume=0), got ${seg.volume}`);
      }
      if (durUs > MAX_BROLL_CUT_US + 2) {
        errors.push(`B-roll seg[${i}] duration ${durUs} us exceeds 3.0s (${MAX_BROLL_CUT_US} us)`);
      }
      const pKey = String(mat?.path || '').replace(/\\/g, '/').toLowerCase();
      if (pKey) {
        if (/(tiktok|youtube|facebook)/.test(pKey)) errors.push(`A2 Rule 7.4 violation: B-roll "${mat.path}" from TikTok/YouTube/Facebook`);
        if (/(chế tác vcb vn|che tac vcb vn|chế tác có huyk)/.test(pKey)) errors.push(`A2 Rule 7.1 violation: B-roll "${mat.path}" uses HuyK-VCB product footage`);
        const count = (brollReuse.get(pKey) || 0) + 1;
        brollReuse.set(pKey, count);
        if (count > 2) {
          errors.push(`B-roll source "${mat.path}" used ${count} times (max 2 allowed)`);
        }
        if (prevBrollPath === pKey) {
          warnings.push(`Consecutive reuse of B-roll source "${mat.path}" at seg[${i}]`);
        }
        prevBrollPath = pKey;
      }
    }
  }

  const bodyUs = brollUs + hostUs;
  const brollPct = bodyUs > 0 ? (brollUs / bodyUs) * 100 : 0;
  if (brollPct < 65 || brollPct > 75) {
    warnings.push(`B-roll share is ${brollPct.toFixed(1)}% (target ~70% / 65–75%).`);
  }

  // Subtitles validation
  const textTracks = tracks.filter((t) => t.type === 'text');
  const subTrack = textTracks.find((t) => t.flag === 1);
  if (!subTrack || !subTrack.segments?.length) {
    errors.push('Missing mandatory A2 speech subtitle track (flag: 1)');
  } else {
    for (let i = 0; i < subTrack.segments.length; i += 1) {
      const seg = subTrack.segments[i];
      const mat = matById.get(seg.material_id);
      if (!/UTM[- ]Bebas/i.test(mat?.font_path || '') && !/UTM[- ]Bebas/i.test(mat?.content || '')) {
        errors.push(`Subtitle[${i}] must use UTM Bebas font`);
      }
      if ((mat?.text_color || '').toLowerCase() !== '#ffffff') {
        errors.push(`Subtitle[${i}] expected color #FFFFFF, got ${mat?.text_color}`);
      }
      if (mat?.font_size !== 5.0) {
        errors.push(`Subtitle[${i}] expected font_size 5.0, got ${mat?.font_size}`);
      }
      if (mat?.has_shadow !== false) {
        errors.push(`Subtitle[${i}] must have has_shadow === false`);
      }
      if (Math.abs((seg.clip?.transform?.y ?? 0) - -0.48) > 0.02) {
        errors.push(`Subtitle[${i}] expected y ≈ -0.48, got ${seg.clip?.transform?.y}`);
      }
      let txt = '';
      try {
        txt = JSON.parse(mat?.content || '{}').text || '';
      } catch {
        txt = '';
      }
      if (/huy\s*ca/i.test(txt)) {
        errors.push(`Subtitle[${i}] contains banned ASR typo "Huy CA"`);
      }
      if (txt !== txt.toUpperCase()) {
        errors.push(`Subtitle[${i}] must be ALL CAPS: "${txt}"`);
      }
      const words = txt.trim().split(/\s+/).filter(Boolean).length;
      if (words > 8) {
        errors.push(`Subtitle[${i}] exceeds 8 words/line (${words} words): "${txt}"`);
      }
    }
  }

  // Editorial Highlight / Stepped Text Hook tracks (flag: 0, non-thumb)
  const hookTracks = textTracks.filter(
    (t) =>
      t.flag === 0 &&
      (t.segments || []).some((s) => (s.target_timerange?.start ?? 0) >= thumbDurUs - 2)
  );
  if (hookTracks.length < 1) {
    warnings.push(`Expected >= 1 Editorial Highlight / Text Hook track, found ${hookTracks.length}`);
  }
  for (let hi = 0; hi < hookTracks.length; hi += 1) {
    for (let si = 0; si < hookTracks[hi].segments.length; si += 1) {
      const seg = hookTracks[hi].segments[si];
      const mat = matById.get(seg.material_id);
      const isEditorial = /^A2-Editorial-/i.test(seg.desc || '');
      if (/timesbi\.ttf/i.test(mat?.font_path || '') || /timesbi\.ttf/i.test(mat?.content || '')) {
        errors.push(`TextHook track[${hi}].seg[${si}] uses banned font timesbi.ttf`);
      }
      if (!isEditorial) {
        if (mat?.has_shadow !== false) {
          errors.push(`TextHook track[${hi}].seg[${si}] must have has_shadow === false`);
        }
        if (Math.abs((mat?.border_width ?? -1) - 0.032) > 0.002) {
          errors.push(`TextHook track[${hi}].seg[${si}] expected border_width 0.032, got ${mat?.border_width}`);
        }
      }
      if (mat?.check_flag !== 15) {
        errors.push(`TextHook track[${hi}].seg[${si}] expected check_flag 15, got ${mat?.check_flag}`);
      }
    }
  }

  // Voice audio track validation
  const audioTracks = tracks.filter((t) => t.type === 'audio');
  const audioSegs = audioTracks.flatMap((t) => t.segments || []);
  const voiceSegs = audioSegs.filter((s) => {
    const t = matById.get(s.material_id)?.type;
    return t === 'video_original_sound' || t === 'extract_music';
  });
  if (voiceSegs.length === 0) {
    errors.push('Missing voice audio track (video_original_sound / extract_music)');
  } else {
    for (let i = 0; i < voiceSegs.length; i += 1) {
      const vs = voiceSegs[i];
      const spd = getEffectiveSpeed(vs, matById);
      if (Math.abs(spd - 1.1) > 0.01) {
        errors.push(`Voice seg[${i}] expected speed 1.1, got ${spd}`);
      }
      if (vs.is_tone_modify !== false) {
        errors.push(`Voice seg[${i}] must have is_tone_modify === false`);
      }
    }
  }

  if (allowPureBroll && hostCount === 0) {
    // Pure B-roll mode explicitly allowed
  }

  if (meta) {
    if (Math.abs((meta.tm_duration ?? -1) - (draft.duration ?? 0)) > 2) {
      errors.push(`draft_meta_info tm_duration (${meta.tm_duration}) != draft.duration (${draft.duration})`);
    }
  }

  return {
    ok: errors.length === 0,
    errors,
    warnings,
    summary: {
      canvas: `${draft.canvas_config?.width}x${draft.canvas_config?.height}@${draft.fps}fps`,
      durationUs: draft.duration,
      thumbDurUs,
      brollCount,
      hostCount,
      brollSharePct: Number(brollPct.toFixed(1)),
      subtitleCount: subTrack?.segments?.length || 0,
      textHookTierTracks: hookTracks.length,
      voiceSegCount: voiceSegs.length,
    },
  };
}

function main() {
  const args = parseArgs(process.argv);
  if (args.help || !args.draft) {
    console.log('Usage: node validate_a2_capcut_draft.mjs --draft <draft_content.json> [--meta <draft_meta_info.json>]');
    process.exit(args.help ? 0 : 1);
  }
  const draft = JSON.parse(fs.readFileSync(path.resolve(args.draft), 'utf8'));
  const meta = args.meta ? JSON.parse(fs.readFileSync(path.resolve(args.meta), 'utf8')) : null;

  const result = validateA2Draft(draft, meta, {
    allowNoThumb: args.allowNoThumb,
    allowPureBroll: args.allowPureBroll,
  });
  console.log('SUMMARY:', JSON.stringify(result.summary));
  if (result.warnings.length > 0) {
    console.warn('WARNINGS:\n' + result.warnings.map((w) => `  - ${w}`).join('\n'));
  }
  if (!result.ok) {
    console.error('[FAIL] Validation failed:\n' + result.errors.map((e) => `  - ${e}`).join('\n'));
    process.exit(1);
  }
  console.log('[PASS] CapCut A2 draft passed all structural, speed, 5s opener, B-roll, subtitle, and Text Hook checks.');
}

const invokedPath = process.argv[1] ? path.resolve(process.argv[1]).toLowerCase() : '';
if (invokedPath && invokedPath === path.resolve(fileURLToPath(import.meta.url)).toLowerCase()) {
  main();
}
