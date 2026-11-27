import '@fontsource/roboto-condensed/700.css';
import '@fontsource/roboto-condensed/800.css';
import '@fontsource/montserrat/700.css';
import '@fontsource/montserrat/800.css';
import type React from 'react';

export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const VIDEO_FPS = 30;

// SOP §6.1 Color System
export const COLORS = {
  gold: '#FFD700',
  goldWarm: '#FFC107',
  red: '#FF1744',
  redDeep: '#E53935',
  green: '#00C853',
  white: '#FFFFFF',
  black: '#0A0A0C',
  darkBox: 'rgba(10, 10, 14, 0.78)',
  darkBoxStrong: 'rgba(8, 8, 12, 0.88)',
  cyanAccent: '#00E5FF',
  pinkAccent: '#FF4081',
} as const;

// SOP §6.4 Safe Zones (1080x1920)
export const SAFE_ZONES = {
  top: 292,      // >= 15% of 1920 = 288px
  bottom: 430,   // >= 22% of 1920 = 422.4px
  right: 172,    // >= 15% of 1080 = 162px
  left: 56,
  stickerBottom: 268, // ~14% from bottom (SOP 12-15% rule)
} as const;

export const FONT_CONDENSED = '"Roboto Condensed", "Montserrat", sans-serif';
export const FONT_DISPLAY = '"Montserrat", "Roboto Condensed", sans-serif';

// SOP §6.2 High-contrast stroke & drop shadow for ALL text over video/images
export const TEXT_STROKE_STYLE: React.CSSProperties = {
  fontFamily: FONT_CONDENSED,
  fontWeight: 800,
  textTransform: 'uppercase',
  letterSpacing: '0.02em',
  WebkitTextStroke: '5px #000000',
  paintOrder: 'stroke fill',
  textShadow: '0 6px 18px rgba(0, 0, 0, 0.92), 0 2px 6px rgba(0, 0, 0, 0.95)',
};

export const TEXT_STROKE_THICK: React.CSSProperties = {
  ...TEXT_STROKE_STYLE,
  WebkitTextStroke: '7px #000000',
  textShadow: '0 8px 22px rgba(0, 0, 0, 0.96), 0 3px 8px rgba(0, 0, 0, 1)',
};
