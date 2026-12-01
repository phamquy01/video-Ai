import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/700.css';
import React from 'react';
import {
  Img,
  OffthreadVideo,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export const JADE_SANS = '"Montserrat", sans-serif';
export const JADE_SERIF = '"Times New Roman", Georgia, serif';

export const JADE_COLORS = {
  bg: '#060B09',
  surface: '#0B1512',
  jadeGlow: 'rgba(26, 86, 64, 0.22)',
  ivory: '#F5F2EB',
  gold: '#E6C98F',
  goldSoft: 'rgba(230, 201, 143, 0.34)',
  celadon: '#7BC4A4',
  muted: '#B8C7BF',
  vermilion: '#9E3329',
} as const;

export interface JadeCaptionToken {
  text: string;
  highlight?: boolean;
  italic?: boolean;
}

export interface JadeCaptionLine {
  id: string;
  startSec: number;
  endSec: number;
  kicker?: string;
  tokens: JadeCaptionToken[];
}

export interface BrollClipSpec {
  src: string;
  mediaStartSec?: number;
  startSec: number;
  endSec: number;
  objectPositionY?: string;
}

export interface SplitBookendSceneData {
  kind: 'split_bookend';
  id: string;
  chapterLabel: string;
  huykStartFromFrame: number;
  topMedia: {
    type: 'video' | 'image';
    src: string;
    mediaStartSec?: number;
    objectPositionY?: string;
  };
  plaqueKicker: string;
  plaqueThesis: string;
  unveilFullscreenAtSec?: number;
  captions: JadeCaptionLine[];
}

export interface IntimateHostSceneData {
  kind: 'intimate_host';
  id: string;
  chapterLabel: string;
  huykStartFromFrame: number;
  captions: JadeCaptionLine[];
}

export interface CinemaBrollSceneData {
  kind: 'cinema_broll';
  id: string;
  chapterLabel: string;
  clips: BrollClipSpec[];
  editorialTitle?: {
    kicker: string;
    headline: string;
    italicWord?: string;
  };
  captions: JadeCaptionLine[];
}

export interface ClassicalScrollSceneData {
  kind: 'classical_scroll';
  id: string;
  chapterLabel: string;
  artSrc: string;
  sealText: string;
  quoteText: string;
  subCaption: string;
}

export interface MuseumGalleryCallout {
  num: string;
  text: string;
  appearSec: number;
}

export interface MuseumGallerySceneData {
  kind: 'museum_gallery';
  id: string;
  chapterLabel: string;
  backdropVideoSrc: string;
  backdropMediaStartSec?: number;
  plateMedia: {
    type: 'video' | 'image';
    src: string;
    mediaStartSec?: number;
    objectPositionY?: string;
  };
  insetPortraitSrc?: string;
  galleryKicker: string;
  callouts: MuseumGalleryCallout[];
  captions: JadeCaptionLine[];
}

export type JadeStorySceneData =
  | SplitBookendSceneData
  | IntimateHostSceneData
  | CinemaBrollSceneData
  | ClassicalScrollSceneData
  | MuseumGallerySceneData;

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function easeOutCubic(t: number): number {
  const u = clamp(t, 0, 1);
  return 1 - Math.pow(1 - u, 3);
}

const GOLD_DUST_MOTES = [
  { xPct: 12, baseYPct: 82, size: 3.5, speed: 6.2, phase: 0.2 },
  { xPct: 28, baseYPct: 64, size: 2.5, speed: 4.8, phase: 1.4 },
  { xPct: 44, baseYPct: 91, size: 4.0, speed: 5.5, phase: 2.8 },
  { xPct: 62, baseYPct: 73, size: 3.0, speed: 7.1, phase: 0.9 },
  { xPct: 76, baseYPct: 86, size: 2.8, speed: 5.0, phase: 3.7 },
  { xPct: 84, baseYPct: 58, size: 3.6, speed: 6.4, phase: 2.1 },
  { xPct: 19, baseYPct: 44, size: 2.2, speed: 4.2, phase: 4.3 },
  { xPct: 53, baseYPct: 38, size: 3.2, speed: 5.9, phase: 1.9 },
];

export const ImperialChapterChrome: React.FC<{
  chapterLabel: string;
  totalContentFrames: number;
}> = ({ chapterLabel, totalContentFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeSec = frame / fps;
  const progress = clamp(frame / Math.max(1, totalContentFrames), 0, 1);
  const driftX = Math.sin(timeSec * 0.22) * 35;
  const driftY = Math.cos(timeSec * 0.17) * 28;

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      {/* Ambient radial emerald luminance depth */}
      <div
        style={{
          position: 'absolute',
          top: `${-6 + driftY * 0.1}%`,
          left: `${-12 + driftX * 0.12}%`,
          width: 920,
          height: 920,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${JADE_COLORS.jadeGlow} 0%, rgba(6, 11, 9, 0) 70%)`,
          zIndex: 1,
        }}
      />

      {/* Subtle warm gold dust motes across dark luxury depth */}
      {GOLD_DUST_MOTES.map((mote, i) => {
        const y = ((mote.baseYPct - timeSec * (mote.speed * 0.38) + 110) % 105) - 2;
        const x = mote.xPct + Math.sin(timeSec * 0.6 + mote.phase) * 1.4;
        const alpha = 0.18 + 0.18 * Math.sin(timeSec * 1.3 + mote.phase);
        return (
          <div
            key={`mote-${i}`}
            style={{
              position: 'absolute',
              left: `${x.toFixed(2)}%`,
              top: `${y.toFixed(2)}%`,
              width: mote.size,
              height: mote.size,
              borderRadius: '50%',
              backgroundColor: JADE_COLORS.gold,
              opacity: alpha,
              zIndex: 55,
              boxShadow: `0 0 8px rgba(230, 201, 143, 0.5)`,
            }}
          />
        );
      })}

      {/* Persistent documentary chapter thread (Top 15% & Right 15% safe zone) */}
      <div
        style={{
          position: 'absolute',
          top: '14.8%',
          left: '7%',
          right: '15%',
          zIndex: 85,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 8,
          }}
        >
          <span
            style={{
              fontFamily: JADE_SANS,
              fontWeight: 600,
              fontSize: 17,
              letterSpacing: '0.18em',
              color: JADE_COLORS.gold,
              textTransform: 'uppercase',
              textShadow: '0 2px 10px rgba(0,0,0,0.85)',
            }}
          >
            {chapterLabel}
          </span>
          <span
            style={{
              fontFamily: JADE_SANS,
              fontWeight: 500,
              fontSize: 14,
              letterSpacing: '0.16em',
              color: 'rgba(245, 242, 235, 0.56)',
              textShadow: '0 2px 8px rgba(0,0,0,0.85)',
            }}
          >
            HUYK · VIỄN CHÍ BẢO
          </span>
        </div>
        <div
          style={{
            width: '100%',
            height: 2,
            backgroundColor: 'rgba(230, 201, 143, 0.22)',
            borderRadius: 2,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${(progress * 100).toFixed(2)}%`,
              height: '100%',
              background: `linear-gradient(90deg, ${JADE_COLORS.celadon} 0%, ${JADE_COLORS.gold} 100%)`,
            }}
          />
        </div>
      </div>
    </div>
  );
};

export const LiteraryCaptionBlock: React.FC<{
  captions: JadeCaptionLine[];
  timeSec: number;
  withOrnament?: boolean;
}> = ({ captions, timeSec, withOrnament = false }) => {
  const active = captions.find((c) => timeSec >= c.startSec && timeSec <= c.endSec);
  if (!active) return null;

  const enterT = easeOutCubic((timeSec - active.startSec) / 0.28);
  const fadeOut = clamp((active.endSec - timeSec) / 0.16, 0, 1);
  const alpha = Math.min(enterT, fadeOut);
  const translateY = (1 - enterT) * 12;
  const blurPx = (1 - enterT) * 3.5;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: '22.5%',
        left: '7%',
        right: '15%',
        zIndex: 75,
        textAlign: 'center',
        pointerEvents: 'none',
        opacity: alpha,
        transform: `translateY(${translateY.toFixed(1)}px)`,
        filter: blurPx > 0.05 ? `blur(${blurPx.toFixed(1)}px)` : 'none',
      }}
    >
      {withOrnament && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 14,
            marginBottom: 12,
          }}
        >
          <div style={{ width: 56, height: 1, backgroundColor: JADE_COLORS.goldSoft }} />
          <span style={{ color: JADE_COLORS.gold, fontSize: 16 }}>❖</span>
          <div style={{ width: 56, height: 1, backgroundColor: JADE_COLORS.goldSoft }} />
        </div>
      )}

      {active.kicker && (
        <div
          style={{
            fontFamily: JADE_SANS,
            fontWeight: 600,
            fontSize: 20,
            letterSpacing: '0.16em',
            color: JADE_COLORS.muted,
            textTransform: 'uppercase',
            marginBottom: 8,
            textShadow: '0 2px 12px rgba(0, 0, 0, 0.92)',
          }}
        >
          {active.kicker}
        </div>
      )}

      <div
        style={{
          fontFamily: JADE_SERIF,
          fontSize: 47,
          lineHeight: 1.24,
          textShadow: '0 4px 22px rgba(0, 0, 0, 0.95)',
        }}
      >
        {active.tokens.map((tok, i) => (
          <span
            key={`${active.id}-t-${i}`}
            style={{
              fontFamily: tok.italic ? JADE_SERIF : JADE_SERIF,
              fontStyle: tok.italic ? 'italic' : 'normal',
              fontWeight: tok.highlight ? 700 : 400,
              color: tok.highlight ? JADE_COLORS.gold : JADE_COLORS.ivory,
              marginLeft: i > 0 ? 10 : 0,
            }}
          >
            {tok.text}
          </span>
        ))}
      </div>
    </div>
  );
};

export const JadeSceneRenderer: React.FC<{ scene: JadeStorySceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const timeSec = frame / fps;
  const durSec = durationInFrames / fps;
  const enterT = easeOutCubic(timeSec / 0.34);

  switch (scene.kind) {
    case 'split_bookend': {
      const unveilT =
        scene.unveilFullscreenAtSec !== undefined
          ? easeOutCubic((timeSec - scene.unveilFullscreenAtSec) / 0.55)
          : 0;
      const topOverlayAlpha = 1 - unveilT;

      // Interpolate smoothly from lower split (top: 44%, height: 56%) to IntimateHost (top: 6%, height: 71.15%)
      const hostTopPct = 44 - unveilT * 38;
      const hostHeightPct = 56 + unveilT * 15.15;
      const objPosY = 92 - unveilT * 42;
      const mediaStartFrame = Math.max(0, Math.round((scene.topMedia.mediaStartSec ?? 0) * fps));
      const activeHorizonCap = scene.captions.find(
        (c) => timeSec >= c.startSec && timeSec <= c.endSec,
      );

      return (
        <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
          {/* Lower Feathered Lip-Synced HuyK Video Layer */}
          <div
            style={{
              position: 'absolute',
              top: `${hostTopPct.toFixed(2)}%`,
              left: 0,
              right: 0,
              height: `${hostHeightPct.toFixed(2)}%`,
              zIndex: 15,
              overflow: 'hidden',
            }}
          >
            <OffthreadVideo
              src={staticFile('jade-video/huyk_lipsync_master_30fps.mp4')}
              startFrom={scene.huykStartFromFrame}
              muted
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: `50% ${objPosY.toFixed(1)}%`,
              }}
            />
            {/* Top feather dissolve + Bottom velvet blend */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                pointerEvents: 'none',
                background:
                  'linear-gradient(to bottom, #060B09 0%, rgba(6,11,9,0.78) 14%, rgba(6,11,9,0) 32%, rgba(6,11,9,0) 68%, rgba(6,11,9,0.88) 91%, #060B09 100%)',
              }}
            />
          </div>

          {/* Upper Cultural B-Roll / Still Showcase Layer (`0%..49%`) */}
          {topOverlayAlpha > 0.01 && (
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '49%',
                zIndex: 25,
                opacity: topOverlayAlpha,
                overflow: 'hidden',
              }}
            >
              {scene.topMedia.type === 'video' ? (
                <OffthreadVideo
                  src={staticFile(scene.topMedia.src)}
                  startFrom={mediaStartFrame}
                  muted
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: `50% ${scene.topMedia.objectPositionY ?? '36%'}`,
                    filter: 'contrast(1.04) saturate(1.06)',
                  }}
                />
              ) : (
                <Img
                  src={staticFile(scene.topMedia.src)}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: `50% ${scene.topMedia.objectPositionY ?? '32%'}`,
                    transform: `scale(${(1 + 0.04 * (timeSec / Math.max(0.5, durSec))).toFixed(4)})`,
                  }}
                />
              )}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(to bottom, rgba(6,11,9,0.58) 0%, rgba(6,11,9,0) 34%, rgba(6,11,9,0) 64%, #060B09 100%)',
                }}
              />
            </div>
          )}

          {/* Frosted Dark-Jade Horizon Plaque keeps captions cleanly off HuyK's face during SplitBookend */}
          {topOverlayAlpha > 0.02 && (
            <div
              style={{
                position: 'absolute',
                top: '41.5%',
                left: '7%',
                right: '15%',
                zIndex: 45,
                opacity: Math.min(enterT, topOverlayAlpha),
                transform: `translateY(${((1 - enterT) * 14).toFixed(1)}px)`,
                backgroundColor: 'rgba(6, 12, 10, 0.88)',
                border: '1px solid rgba(230, 201, 143, 0.44)',
                borderRadius: 12,
                padding: '13px 22px',
                boxShadow: '0 14px 36px rgba(0, 0, 0, 0.58)',
                pointerEvents: 'none',
              }}
            >
              <div
                style={{
                  fontFamily: JADE_SANS,
                  fontWeight: 600,
                  fontSize: 16,
                  letterSpacing: '0.16em',
                  color: JADE_COLORS.celadon,
                  textTransform: 'uppercase',
                  marginBottom: 4,
                }}
              >
                {scene.plaqueKicker}
              </div>
              <div
                style={{
                  fontFamily: JADE_SERIF,
                  fontSize: 34,
                  lineHeight: 1.22,
                  color: JADE_COLORS.ivory,
                }}
              >
                {activeHorizonCap ? (
                  activeHorizonCap.tokens.map((tok, idx) => (
                    <span
                      key={`hp-${idx}`}
                      style={{
                        fontStyle: tok.italic ? 'italic' : 'normal',
                        color: tok.highlight ? JADE_COLORS.gold : JADE_COLORS.ivory,
                        marginLeft: idx > 0 ? 8 : 0,
                      }}
                    >
                      {tok.text}
                    </span>
                  ))
                ) : (
                  <span style={{ fontStyle: 'italic', color: JADE_COLORS.gold }}>
                    {scene.plaqueThesis}
                  </span>
                )}
              </div>
            </div>
          )}

          {scene.unveilFullscreenAtSec !== undefined && unveilT > 0.55 && (
            <LiteraryCaptionBlock
              captions={scene.captions}
              timeSec={timeSec}
              withOrnament
            />
          )}
        </div>
      );
    }

    case 'intimate_host': {
      const pushScale = 1.0 + 0.028 * clamp(timeSec / Math.max(0.5, durSec), 0, 1);

      return (
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            backgroundColor: JADE_COLORS.bg,
            overflow: 'hidden',
          }}
        >
          {/* Native 1080x1366 portrait container (`top: 6%, height: 71.15%`) with seamless bottom feather */}
          <div
            style={{
              position: 'absolute',
              top: '6%',
              left: 0,
              width: '100%',
              height: '71.15%',
              zIndex: 15,
              overflow: 'hidden',
            }}
          >
            <OffthreadVideo
              src={staticFile('jade-video/huyk_lipsync_master_30fps.mp4')}
              startFrom={scene.huykStartFromFrame}
              muted
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `scale(${pushScale.toFixed(4)})`,
                transformOrigin: '50% 42%',
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                pointerEvents: 'none',
                background:
                  'linear-gradient(to bottom, #060B09 0%, rgba(6,11,9,0.52) 14%, rgba(6,11,9,0) 28%, rgba(6,11,9,0) 74%, rgba(6,11,9,0.82) 91%, #060B09 100%)',
              }}
            />
          </div>

          <LiteraryCaptionBlock captions={scene.captions} timeSec={timeSec} withOrnament />
        </div>
      );
    }

    case 'cinema_broll': {
      const sorted = [...scene.clips].sort((a, b) => a.startSec - b.startSec);

      return (
        <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
          {sorted.map((clip, idx) => {
            const nextClip = sorted[idx + 1];
            const fadeDur = 0.9;
            const visibleEnd = nextClip ? clip.endSec + fadeDur : clip.endSec;
            if (timeSec < clip.startSec || timeSec > visibleEnd) return null;

            const inAlpha = idx === 0 ? 1 : clamp((timeSec - clip.startSec) / fadeDur, 0, 1);
            const kb = 1.0 + 0.04 * clamp((timeSec - clip.startSec) / Math.max(0.5, clip.endSec - clip.startSec), 0, 1);
            const startFrom = Math.max(0, Math.round((clip.mediaStartSec ?? 0) * fps));

            return (
              <div
                key={`cb-${clip.src}-${idx}`}
                style={{
                  position: 'absolute',
                  inset: 0,
                  zIndex: 10 + idx,
                  opacity: inAlpha,
                  overflow: 'hidden',
                }}
              >
                <OffthreadVideo
                  src={staticFile(clip.src)}
                  startFrom={startFrom}
                  muted
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: `50% ${clip.objectPositionY ?? '42%'}`,
                    transform: `scale(${kb.toFixed(4)})`,
                    filter: 'contrast(1.03) brightness(0.92)',
                  }}
                />
              </div>
            );
          })}

          {/* Moody dark-jade editorial vignette */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 30,
              pointerEvents: 'none',
              background:
                'linear-gradient(to bottom, rgba(6,11,9,0.72) 0%, rgba(6,11,9,0.18) 28%, rgba(6,11,9,0.08) 54%, rgba(6,11,9,0.86) 86%, #060B09 100%)',
            }}
          />

          {scene.editorialTitle && (
            <div
              style={{
                position: 'absolute',
                top: '21.5%',
                left: '7%',
                right: '15%',
                zIndex: 50,
                borderLeft: `3px solid ${JADE_COLORS.gold}`,
                paddingLeft: 20,
                opacity: enterT,
                transform: `translateY(${((1 - enterT) * 14).toFixed(1)}px)`,
                pointerEvents: 'none',
              }}
            >
              <div
                style={{
                  fontFamily: JADE_SANS,
                  fontWeight: 600,
                  fontSize: 18,
                  letterSpacing: '0.16em',
                  color: JADE_COLORS.celadon,
                  textTransform: 'uppercase',
                  marginBottom: 8,
                  textShadow: '0 2px 12px rgba(0,0,0,0.85)',
                }}
              >
                {scene.editorialTitle.kicker}
              </div>
              <div
                style={{
                  fontFamily: JADE_SERIF,
                  fontSize: 48,
                  lineHeight: 1.15,
                  color: JADE_COLORS.ivory,
                  textShadow: '0 4px 18px rgba(0,0,0,0.9)',
                }}
              >
                {scene.editorialTitle.headline}{' '}
                {scene.editorialTitle.italicWord && (
                  <span style={{ fontStyle: 'italic', color: JADE_COLORS.gold }}>
                    {scene.editorialTitle.italicWord}
                  </span>
                )}
              </div>
            </div>
          )}

          <LiteraryCaptionBlock captions={scene.captions} timeSec={timeSec} withOrnament />
        </div>
      );
    }

    case 'classical_scroll': {
      const quoteFade = easeOutCubic((timeSec - 0.35) / 0.55);
      const artScale = 1.0 + 0.03 * clamp(timeSec / Math.max(1, durSec), 0, 1);

      return (
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            backgroundColor: '#07100D',
            overflow: 'hidden',
          }}
        >
          {/* Delicate inner antique-gold silk frame (respecting all safe zones) */}
          <div
            style={{
              position: 'absolute',
              top: '19.5%',
              left: '8%',
              right: '15%',
              bottom: '22.5%',
              border: '1px solid rgba(230, 201, 143, 0.34)',
              borderRadius: 16,
              backgroundColor: 'rgba(11, 21, 18, 0.65)',
              padding: '28px 30px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              zIndex: 25,
            }}
          >
            {/* Classical Scholar Artwork */}
            <div
              style={{
                width: '100%',
                height: 560,
                borderRadius: 10,
                overflow: 'hidden',
                border: '1px solid rgba(230, 201, 143, 0.28)',
                position: 'relative',
              }}
            >
              <Img
                src={staticFile(scene.artSrc)}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: '50% 30%',
                  transform: `scale(${artScale.toFixed(4)})`,
                  filter: 'sepia(0.18) contrast(1.04) brightness(0.92)',
                }}
              />
              {/* Vermilion Traditional Scholar Stamp */}
              <div
                style={{
                  position: 'absolute',
                  top: 18,
                  right: 18,
                  padding: '6px 14px',
                  borderRadius: 4,
                  border: '2px solid #F5F2EB',
                  backgroundColor: JADE_COLORS.vermilion,
                  fontFamily: JADE_SANS,
                  fontWeight: 700,
                  fontSize: 16,
                  letterSpacing: '0.16em',
                  color: '#F5F2EB',
                  boxShadow: '0 6px 16px rgba(0,0,0,0.45)',
                }}
              >
                {scene.sealText}
              </div>
            </div>

            {/* Classical Serif Proverb */}
            <div
              style={{
                textAlign: 'center',
                opacity: quoteFade,
                transform: `translateY(${((1 - quoteFade) * 14).toFixed(1)}px)`,
                padding: '8px 6px',
              }}
            >
              <div
                style={{
                  fontFamily: JADE_SERIF,
                  fontStyle: 'italic',
                  fontSize: 60,
                  lineHeight: 1.16,
                  color: JADE_COLORS.gold,
                  marginBottom: 16,
                  textShadow: '0 4px 20px rgba(0, 0, 0, 0.7)',
                }}
              >
                “{scene.quoteText}”
              </div>
              <div
                style={{
                  fontFamily: JADE_SANS,
                  fontWeight: 500,
                  fontSize: 22,
                  lineHeight: 1.45,
                  color: JADE_COLORS.ivory,
                  opacity: 0.86,
                }}
              >
                {scene.subCaption}
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'museum_gallery': {
      const backStart = Math.max(0, Math.round((scene.backdropMediaStartSec ?? 0) * fps));
      const plateStart = Math.max(0, Math.round((scene.plateMedia.mediaStartSec ?? 0) * fps));

      return (
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            backgroundColor: JADE_COLORS.bg,
            overflow: 'hidden',
          }}
        >
          {/* Blurred ambient gallery video backdrop */}
          <OffthreadVideo
            src={staticFile(scene.backdropVideoSrc)}
            startFrom={backStart}
            muted
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: 0.3,
              filter: 'blur(10px) brightness(0.65)',
              transform: 'scale(1.06)',
            }}
          />

          {/* Framed Museum Showcase Plate (`top: 20.5%`, height: 480px) */}
          <div
            style={{
              position: 'absolute',
              top: '20.5%',
              left: '8%',
              right: '15%',
              height: 480,
              borderRadius: 14,
              overflow: 'hidden',
              border: '1px solid rgba(230, 201, 143, 0.45)',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.65)',
              zIndex: 30,
              opacity: enterT,
              transform: `translateY(${((1 - enterT) * 16).toFixed(1)}px)`,
            }}
          >
            {scene.plateMedia.type === 'video' ? (
              <OffthreadVideo
                src={staticFile(scene.plateMedia.src)}
                startFrom={plateStart}
                muted
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: `50% ${scene.plateMedia.objectPositionY ?? '36%'}`,
                }}
              />
            ) : (
              <Img
                src={staticFile(scene.plateMedia.src)}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: `50% ${scene.plateMedia.objectPositionY ?? '30%'}`,
                }}
              />
            )}

            {/* Gallery Plate Badge */}
            <div
              style={{
                position: 'absolute',
                top: 16,
                left: 16,
                padding: '6px 14px',
                borderRadius: 999,
                backgroundColor: 'rgba(6, 11, 9, 0.82)',
                border: '1px solid rgba(230, 201, 143, 0.35)',
                fontFamily: JADE_SANS,
                fontWeight: 600,
                fontSize: 14,
                letterSpacing: '0.16em',
                color: JADE_COLORS.gold,
                textTransform: 'uppercase',
              }}
            >
              {scene.galleryKicker}
            </div>

            {scene.insetPortraitSrc && (
              <div
                style={{
                  position: 'absolute',
                  right: 16,
                  bottom: 16,
                  width: 148,
                  height: 172,
                  borderRadius: 10,
                  overflow: 'hidden',
                  border: `2px solid ${JADE_COLORS.gold}`,
                  boxShadow: '0 10px 28px rgba(0, 0, 0, 0.65)',
                }}
              >
                <Img
                  src={staticFile(scene.insetPortraitSrc)}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            )}
          </div>

          {/* Staggered Cultural / Gemological Callouts (`top: 48%..64%`) */}
          <div
            style={{
              position: 'absolute',
              top: '48.2%',
              left: '8%',
              right: '15%',
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              zIndex: 45,
              pointerEvents: 'none',
            }}
          >
            {scene.callouts.map((item) => {
              const t = easeOutCubic((timeSec - item.appearSec) / 0.32);
              return (
                <div
                  key={`${scene.id}-${item.num}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 18,
                    padding: '13px 20px',
                    borderRadius: 10,
                    backgroundColor: 'rgba(11, 21, 18, 0.84)',
                    border: '1px solid rgba(230, 201, 143, 0.25)',
                    opacity: t,
                    transform: `translateY(${((1 - t) * 12).toFixed(1)}px)`,
                  }}
                >
                  <span
                    style={{
                      fontFamily: JADE_SERIF,
                      fontStyle: 'italic',
                      fontSize: 30,
                      color: JADE_COLORS.gold,
                      minWidth: 34,
                    }}
                  >
                    {item.num}
                  </span>
                  <span
                    style={{
                      fontFamily: JADE_SANS,
                      fontWeight: 600,
                      fontSize: 22,
                      color: JADE_COLORS.ivory,
                      letterSpacing: '0.03em',
                    }}
                  >
                    {item.text}
                  </span>
                </div>
              );
            })}
          </div>

          <LiteraryCaptionBlock captions={scene.captions} timeSec={timeSec} />
        </div>
      );
    }
  }
};
