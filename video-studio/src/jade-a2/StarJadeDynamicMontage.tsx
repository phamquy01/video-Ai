import React from 'react';
import {
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  HERITAGE_COLORS,
  HERITAGE_FONTS,
} from '../skills/luxury-heritage/HeritagePrimitives';

interface VideoSegment {
  id: string;
  startSec: number;
  endSec: number;
  kind: 'single_video' | 'split_triptych_huyk';
  videoSrc?: string;
  objectPosition?: string;
}

interface TitleGroup {
  id: string;
  startSec: number;
  endSec: number;
  kicker?: string;
  activeBadge: string;
  isSplitHuyk?: boolean;
}

// 10 rapid dynamic video cuts across 0.00s - 10.67s synced to exact voice.MP3 phrases!
const VIDEO_SEGMENTS: VideoSegment[] = [
  {
    id: 'seg-jade-suite-open',
    startSec: 0.0,
    endSec: 0.9,
    kind: 'single_video',
    videoSrc: 'jade-a2/v3_vids/dyn_jade_suite_open.mp4',
    objectPosition: '50% 48%',
  },
  {
    id: 'seg-jade-wrist-open',
    startSec: 0.9,
    endSec: 1.75,
    kind: 'single_video',
    videoSrc: 'jade-a2/v6_douyin/dy01_bangle_a.mp4',
    objectPosition: '50% 50%',
  },
  {
    id: 'seg-pbb-1',
    startSec: 1.75,
    endSec: 2.95,
    kind: 'single_video',
    videoSrc: 'jade-a2/v3_vids/dyn_pbb_jade_01.mp4',
    objectPosition: '50% 34%',
  },
  {
    // Lưu Diệc Phi angle 1 -> angle 2: ONLY video changes, text stays 100% steady!
    id: 'seg-lyf-1',
    startSec: 2.95,
    endSec: 3.43,
    kind: 'single_video',
    videoSrc: 'jade-a2/v3_vids/dyn_lyf_gala_01.mp4',
    objectPosition: '50% 34%',
  },
  {
    id: 'seg-lyf-2',
    startSec: 3.43,
    endSec: 3.9,
    kind: 'single_video',
    videoSrc: 'jade-a2/v3_vids/dyn_lyf_white_02.mp4',
    objectPosition: '50% 26%',
  },
  {
    // Dương Mịch angle 1 -> angle 2: ONLY video changes, text stays 100% steady!
    id: 'seg-ym-1',
    startSec: 3.9,
    endSec: 4.25,
    kind: 'single_video',
    videoSrc: 'jade-a2/v3_vids/dyn_ym_cannes_01.mp4',
    objectPosition: '50% 34%',
  },
  {
    id: 'seg-ym-2',
    startSec: 4.25,
    endSec: 4.6,
    kind: 'single_video',
    videoSrc: 'jade-a2/v3_vids/dyn_ym_profile_02.mp4',
    objectPosition: '50% 30%',
  },
  {
    // EXACT LIP-SYNCED HUYK #1 (4.60s - 6.60s = f138..f198)
    id: 'seg-triptych-huyk1',
    startSec: 4.6,
    endSec: 6.6,
    kind: 'split_triptych_huyk',
  },
  {
    id: 'seg-pbb-redcarpet',
    startSec: 6.6,
    endSec: 8.65,
    kind: 'single_video',
    videoSrc: 'jade-a2/v3_vids/dyn_pbb_jade_02.mp4',
    objectPosition: '50% 34%',
  },
  {
    // Global 8.65s - 10.67s: "...những món trang sức phỉ thúy vô cùng nổi bật." -> Carved icy jadeite leaf & emerald cabochon pendant on dark silk!
    id: 'seg-jade-oriental-hook',
    startSec: 8.65,
    endSec: 10.67,
    kind: 'single_video',
    videoSrc: 'jade-a2/v7_douyin/dy19_necklace_leaf.mp4',
    objectPosition: '50% 44%',
  },
];

// Decoupled Subject Title Groups: hold text completely steady when cutting across angles of the same person/subject!
const TITLE_GROUPS: TitleGroup[] = [
  {
    id: 'grp-hook',
    startSec: 0.0,
    endSec: 1.75,
    kicker: 'TRANG SỨC SAO HOA NGỮ',
    activeBadge: 'NGỌC PHỈ THÚY',
  },
  {
    id: 'grp-pbb',
    startSec: 1.75,
    endSec: 2.95,
    kicker: '01 · BIỂU TƯỢNG THẢM ĐỎ',
    activeBadge: 'PHẠM BĂNG BĂNG',
  },
  {
    id: 'grp-lyf',
    startSec: 2.95,
    endSec: 3.9,
    kicker: '02 · THẦN TIÊN TỶ TỶ',
    activeBadge: 'LƯU DIỆC PHI',
  },
  {
    id: 'grp-ym',
    startSec: 3.9,
    endSec: 4.6,
    kicker: '03 · MỸ NHÂN THỜI TRANG',
    activeBadge: 'DƯƠNG MỊCH',
  },
  {
    id: 'grp-huyk1',
    startSec: 4.6,
    endSec: 6.6,
    activeBadge: 'PHỈ THÚY',
    isSplitHuyk: true,
  },
  {
    id: 'grp-pbb-showcase',
    startSec: 6.6,
    endSec: 10.67,
    kicker: 'PHẠM BĂNG BĂNG · THẢM ĐỎ',
    activeBadge: 'VÔ CÙNG NỔI BẬT',
  },
];

const StarNamePillsRow: React.FC<{ timeSec: number }> = ({ timeSec }) => {
  const stars = [
    { name: 'PHẠM BĂNG BĂNG', activeFrom: 1.75, activeTo: 2.95 },
    { name: 'LƯU DIỆC PHI', activeFrom: 2.95, activeTo: 3.9 },
    { name: 'DƯƠNG MỊCH', activeFrom: 3.9, activeTo: 4.6 },
  ];

  const isSplitHuyk = timeSec >= 4.6 && timeSec < 6.6;
  if (timeSec < 1.55 || timeSec >= 6.6) return null;

  return (
    <div
      style={{
        position: 'absolute',
        top: isSplitHuyk ? '4.8%' : '13.2%',
        left: 36,
        right: 36,
        display: 'flex',
        justifyContent: 'center',
        gap: 12,
        zIndex: 40,
        pointerEvents: 'none',
      }}
    >
      {stars.map((s) => {
        const isOn = isSplitHuyk || (timeSec >= s.activeFrom && timeSec < s.activeTo);
        return (
          <div
            key={s.name}
            style={{
              padding: '7px 15px',
              borderRadius: 999,
              fontFamily: HERITAGE_FONTS.sans,
              fontSize: 16,
              fontWeight: isOn ? 700 : 500,
              letterSpacing: '0.1em',
              color: isOn ? '#FFE6A3' : 'rgba(255, 255, 255, 0.56)',
              backgroundColor: isOn ? 'rgba(229, 208, 157, 0.24)' : 'rgba(14, 13, 11, 0.56)',
              border: `1.5px solid ${isOn ? '#FFE6A3' : 'rgba(255,255,255,0.22)'}`,
              boxShadow: isOn ? '0 0 22px rgba(255, 224, 140, 0.44)' : 'none',
              transform: isOn ? 'scale(1.06)' : 'scale(0.96)',
            }}
          >
            {s.name}
          </div>
        );
      })}
    </div>
  );
};

export const StarJadeDynamicMontage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeSec = frame / fps;

  const activeSeg =
    VIDEO_SEGMENTS.find((s) => timeSec >= s.startSec && timeSec < s.endSec) ??
    VIDEO_SEGMENTS[VIDEO_SEGMENTS.length - 1];

  const activeGroup =
    TITLE_GROUPS.find((g) => timeSec >= g.startSec && timeSec < g.endSec) ??
    TITLE_GROUPS[TITLE_GROUPS.length - 1];

  const segStartFrame = Math.max(0, Math.round(activeSeg.startSec * fps));
  const groupStartFrame = Math.max(0, Math.round(activeGroup.startSec * fps));
  const groupLocalFrame = Math.max(0, frame - groupStartFrame);

  // Spring animates ONLY once per subject group, NEVER re-bouncing when cutting camera angles of the same star!
  const punch = spring({
    frame: groupLocalFrame,
    fps,
    config: { damping: 18, stiffness: 170 },
  });

  const flashAlpha =
    groupLocalFrame < 4
      ? interpolate(groupLocalFrame, [0, 1.5, 4], [0, 0.18, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  const isSplitHuyk = activeSeg.kind === 'split_triptych_huyk';

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: HERITAGE_COLORS.noir,
        overflow: 'hidden',
      }}
    >
      {/* Dynamic Video Layer — cuts independently of subject title! */}
      {!isSplitHuyk && activeSeg.videoSrc ? (
        <Sequence from={segStartFrame} layout="none">
          <OffthreadVideo
            key={activeSeg.id}
            src={staticFile(activeSeg.videoSrc)}
            muted
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: activeSeg.objectPosition ?? '50% 35%',
            }}
          />
        </Sequence>
      ) : (
        <Sequence from={segStartFrame} layout="none">
          <div style={{ position: 'absolute', inset: 0, backgroundColor: '#0E0D0B' }}>
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '41%',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1fr',
                gap: 5,
                padding: '0 4px',
                overflow: 'hidden',
              }}
            >
              {[
                { src: 'jade-a2/v3_vids/dyn_pbb_jade_01.mp4', label: 'pbb' },
                { src: 'jade-a2/v3_vids/dyn_lyf_gala_01.mp4', label: 'lyf' },
                { src: 'jade-a2/v3_vids/dyn_ym_cannes_01.mp4', label: 'ym' },
              ].map((panel) => (
                <div
                  key={panel.label}
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    overflow: 'hidden',
                    borderRadius: 4,
                  }}
                >
                  <OffthreadVideo
                    src={staticFile(panel.src)}
                    muted
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: '50% 24%',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(180deg, rgba(14,13,11,0.44) 0%, rgba(14,13,11,0.04) 45%, rgba(14,13,11,0.48) 100%)',
                    }}
                  />
                </div>
              ))}
            </div>

            <div
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '59%',
                overflow: 'hidden',
              }}
            >
              <OffthreadVideo
                key="huyk-ok-01-live"
                src={staticFile('jade-a2/huyk_ok/huyk_ok_01.mp4')}
                muted
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: '50% 56%',
                }}
              />
            </div>

            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: '41%',
                height: 3,
                backgroundColor: HERITAGE_COLORS.champagneCream,
                opacity: 0.92,
                zIndex: 25,
              }}
            />
          </div>
        </Sequence>
      )}

      {/* Soft Framing Gradient (keeps faces & bright jade luminous!) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background: isSplitHuyk
            ? 'linear-gradient(180deg, rgba(10,9,8,0.34) 0%, rgba(10,9,8,0) 22%, rgba(10,9,8,0) 80%, rgba(10,9,8,0.38) 100%)'
            : 'linear-gradient(180deg, rgba(10,9,8,0.45) 0%, rgba(10,9,8,0) 24%, rgba(10,9,8,0.04) 64%, rgba(10,9,8,0.68) 100%)',
        }}
      />

      {/* Active Star Highlight Tabs */}
      <StarNamePillsRow timeSec={timeSec} />

      {/* Steady Subject Headline — stays completely still across multi-angle cuts of the same star */}
      <div
        key={activeGroup.id}
        style={{
          position: 'absolute',
          top: activeGroup.isSplitHuyk ? '41%' : '71%',
          left: 48,
          right: 48,
          transform: `translateY(-50%) scale(${interpolate(punch, [0, 1], [0.94, 1])})`,
          opacity: punch,
          textAlign: 'center',
          zIndex: 35,
          pointerEvents: 'none',
        }}
      >
        {activeGroup.kicker ? (
          <div
            style={{
              fontFamily: HERITAGE_FONTS.sans,
              fontSize: 20,
              fontWeight: 600,
              letterSpacing: '0.24em',
              color: HERITAGE_COLORS.champagneCream,
              textTransform: 'uppercase',
              textShadow: '0 2px 14px rgba(0, 0, 0, 0.92)',
              marginBottom: 8,
            }}
          >
            {activeGroup.kicker}
          </div>
        ) : null}
        <div
          style={{
            fontFamily: HERITAGE_FONTS.display,
            fontSize: activeGroup.isSplitHuyk ? 124 : 84,
            fontWeight: 800,
            lineHeight: 0.9,
            letterSpacing: '0.01em',
            textTransform: 'uppercase',
            color: '#FFE9B0',
            textShadow:
              '0 0 34px rgba(123, 212, 160, 0.42), 0 8px 28px rgba(0, 0, 0, 0.92)',
          }}
        >
          {activeGroup.activeBadge}
        </div>
      </div>

      {/* Subtle White-Gold Cut Flash ONLY on subject changes */}
      {flashAlpha > 0 ? (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#FFF5DB',
            opacity: flashAlpha,
            pointerEvents: 'none',
            zIndex: 45,
          }}
        />
      ) : null}
    </div>
  );
};
