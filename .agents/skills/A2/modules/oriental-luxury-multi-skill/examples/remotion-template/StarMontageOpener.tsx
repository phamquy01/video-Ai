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
import type { StarMontageConfig, StarPillTab, SubjectTitleGroup } from './types';

const FONTS = {
  display: '"Roboto Condensed", "Impact", sans-serif',
  sans: '"Montserrat", sans-serif',
} as const;

const COLORS = {
  noir: '#0E0D0B',
  champagneCream: '#EDE0C4',
  activeGold: '#FFE9B0',
} as const;

const ActiveTabsBar: React.FC<{
  tabs: StarPillTab[];
  timeSec: number;
  showFromSec: number;
  hideAtSec: number;
  isSplitHost: boolean;
}> = ({ tabs, timeSec, showFromSec, hideAtSec, isSplitHost }) => {
  if (tabs.length === 0 || timeSec < showFromSec || timeSec >= hideAtSec) return null;

  return (
    <div
      style={{
        position: 'absolute',
        top: isSplitHost ? '4.8%' : '13.2%',
        left: 36,
        right: 36,
        display: 'flex',
        justifyContent: 'center',
        gap: 12,
        zIndex: 40,
        pointerEvents: 'none',
      }}
    >
      {tabs.map((tab) => {
        const isOn = isSplitHost || (timeSec >= tab.activeFrom && timeSec < tab.activeTo);
        return (
          <div
            key={tab.name}
            style={{
              padding: '7px 15px',
              borderRadius: 999,
              fontFamily: FONTS.sans,
              fontSize: 16,
              fontWeight: isOn ? 700 : 500,
              letterSpacing: '0.1em',
              color: isOn ? '#FFE6A3' : 'rgba(255, 255, 255, 0.52)',
              backgroundColor: isOn ? 'rgba(229, 208, 157, 0.22)' : 'rgba(14, 13, 11, 0.62)',
              border: `1.5px solid ${isOn ? '#FFE6A3' : 'rgba(255,255,255,0.2)'}`,
              boxShadow: isOn ? '0 0 22px rgba(255, 224, 140, 0.44)' : 'none',
              transform: isOn ? 'scale(1.06)' : 'scale(0.96)',
            }}
          >
            {tab.name}
          </div>
        );
      })}
    </div>
  );
};

/**
 * Reusable rapid celebrity/gemstone dynamic video opener with 3-panel moving triptych
 * + lip-synced split-horizon host pivot and ZERO redundant bottom subtitles.
 */
export const StarMontageOpener: React.FC<{ config: StarMontageConfig }> = ({ config }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeSec = frame / fps;

  const activeSeg =
    config.segments.find((s) => timeSec >= s.startSec && timeSec < s.endSec) ??
    config.segments[config.segments.length - 1];

  const fallbackGroup: SubjectTitleGroup = {
    id: activeSeg.id,
    startSec: activeSeg.startSec,
    endSec: activeSeg.endSec,
    kicker: activeSeg.kicker,
    activeBadge: activeSeg.activeBadge ?? '',
    isSplitHost: activeSeg.kind === 'split_triptych_host',
  };

  const activeGroup =
    (config.titleGroups &&
      (config.titleGroups.find((g) => timeSec >= g.startSec && timeSec < g.endSec) ??
        config.titleGroups[config.titleGroups.length - 1])) ??
    fallbackGroup;

  const segStartFrame = Math.max(0, Math.round(activeSeg.startSec * fps));
  const groupStartFrame = Math.max(0, Math.round(activeGroup.startSec * fps));
  const groupLocalFrame = Math.max(0, frame - groupStartFrame);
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

  const isSplitHost = activeSeg.kind === 'split_triptych_host';
  const showGroupAsSplit = activeGroup.isSplitHost ?? isSplitHost;
  const splitTopPct = `${activeSeg.splitRatioPct ?? 41}%`;
  const splitBottomPct = `${100 - (activeSeg.splitRatioPct ?? 41)}%`;

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: COLORS.noir,
        overflow: 'hidden',
      }}
    >
      {!isSplitHost && activeSeg.videoSrc ? (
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
          <div style={{ position: 'absolute', inset: 0, backgroundColor: COLORS.noir }}>
            {/* Top Moving Triptych */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: splitTopPct,
                display: 'grid',
                gridTemplateColumns: `repeat(${Math.max(1, (activeSeg.triptychPanels ?? []).length)}, 1fr)`,
                gap: 5,
                padding: '0 4px',
                overflow: 'hidden',
              }}
            >
              {(activeSeg.triptychPanels ?? []).map((panel) => (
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
                        'linear-gradient(180deg, rgba(14,13,11,0.52) 0%, rgba(14,13,11,0.06) 45%, rgba(14,13,11,0.58) 100%)',
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Bottom Lip-Synced Host (Full Hair Headroom) */}
            {activeSeg.hostClipSrc ? (
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: splitBottomPct,
                  overflow: 'hidden',
                }}
              >
                <OffthreadVideo
                  key={`${activeSeg.id}-host`}
                  src={staticFile(activeSeg.hostClipSrc)}
                  muted
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: activeSeg.hostObjectPosition ?? '50% 56%',
                  }}
                />
              </div>
            ) : null}

            {/* Crisp 3px Champagne Cream Horizon Rule */}
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: splitTopPct,
                height: 3,
                backgroundColor: COLORS.champagneCream,
                opacity: 0.92,
                zIndex: 25,
              }}
            />
          </div>
        </Sequence>
      )}

      {/* Framing Vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background: isSplitHost
            ? 'linear-gradient(180deg, rgba(10,9,8,0.42) 0%, rgba(10,9,8,0) 24%, rgba(10,9,8,0) 78%, rgba(10,9,8,0.52) 100%)'
            : 'linear-gradient(180deg, rgba(10,9,8,0.62) 0%, rgba(10,9,8,0.06) 28%, rgba(10,9,8,0.10) 64%, rgba(10,9,8,0.78) 100%)',
        }}
      />

      {/* Optional Active Top Star Pills */}
      <ActiveTabsBar
        tabs={config.starTabs ?? []}
        timeSec={timeSec}
        showFromSec={config.tabsShowFromSec ?? 1.5}
        hideAtSec={config.tabsHideAtSec ?? 6.6}
        isSplitHost={isSplitHost}
      />

      {/* Single Clean Focal Headline — holds steady across multi-angle cuts of the same subject */}
      <div
        key={activeGroup.id}
        style={{
          position: 'absolute',
          top: showGroupAsSplit ? splitTopPct : '66%',
          left: 48,
          right: 48,
          transform: `translateY(-50%) scale(${interpolate(punch, [0, 1], [0.94, 1])})`,
          opacity: punch,
          textAlign: 'center',
          zIndex: 35,
          pointerEvents: 'none',
        }}
      >
        {!showGroupAsSplit && activeGroup.kicker ? (
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 21,
              fontWeight: 600,
              letterSpacing: '0.24em',
              color: COLORS.champagneCream,
              textTransform: 'uppercase',
              textShadow: '0 2px 14px rgba(0, 0, 0, 0.9)',
              marginBottom: 10,
            }}
          >
            {activeGroup.kicker}
          </div>
        ) : null}
        <div
          style={{
            fontFamily: FONTS.display,
            fontSize: showGroupAsSplit ? 126 : 86,
            fontWeight: 800,
            lineHeight: 0.9,
            letterSpacing: '0.01em',
            textTransform: 'uppercase',
            color: COLORS.activeGold,
            textShadow:
              '0 0 34px rgba(123, 212, 160, 0.45), 0 8px 28px rgba(0, 0, 0, 0.94)',
          }}
        >
          {activeGroup.activeBadge}
        </div>
      </div>

      {/* Subtle Cut Flash */}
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
