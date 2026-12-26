"use client";

import { useId } from "react";
import type { BiswaMood } from "../lib/biswa-types.ts";

interface BiswaAvatarProps {
  mood: BiswaMood;
  size?: "sm" | "md" | "lg";
  showWave?: boolean;
}

/**
 * Animated anime-style cartoon portrait inspired by public/profile.jpg:
 * dark wavy hair, neatly trimmed beard, warm smile, navy blazer over white shirt,
 * warm alabaster backdrop with subtle emerald accents.
 * Supports idle breathing/blinking, thinking tilt + dots, talking mouth/bounce,
 * happy sparkle eyes, and an optional waving hand badge.
 */
export function BiswaAvatar({
  mood,
  size = "md",
  showWave = false,
}: BiswaAvatarProps) {
  const uid = useId().replace(/:/g, "");
  const bgGradId = `biswa-bg-${uid}`;
  const blazerGradId = `biswa-blazer-${uid}`;
  const hairGradId = `biswa-hair-${uid}`;
  const skinGradId = `biswa-skin-${uid}`;
  const clipId = `biswa-clip-${uid}`;

  return (
    <span
      className={`biswa-avatar biswa-avatar--${size} is-${mood}`}
      aria-hidden="true"
    >
      <span className="biswa-avatar-ring" />
      <span className="biswa-avatar-frame">
        <svg
          viewBox="0 0 120 120"
          className="biswa-anime-svg"
          role="img"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id={bgGradId} cx="50%" cy="32%" r="72%">
              <stop offset="0%" stopColor="#fbf9f4" />
              <stop offset="72%" stopColor="#efeae0" />
              <stop offset="100%" stopColor="#dce9e3" />
            </radialGradient>
            <linearGradient id={blazerGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#263858" />
              <stop offset="100%" stopColor="#162238" />
            </linearGradient>
            <linearGradient id={hairGradId} x1="20%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#2c2422" />
              <stop offset="55%" stopColor="#1b1716" />
              <stop offset="100%" stopColor="#110f10" />
            </linearGradient>
            <linearGradient id={skinGradId} x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#e5ad82" />
              <stop offset="100%" stopColor="#d19369" />
            </linearGradient>
            <clipPath id={clipId}>
              <circle cx="60" cy="60" r="58" />
            </clipPath>
          </defs>

          <g clipPath={`url(#${clipId})`}>
            {/* Warm alabaster + subtle emerald rim backdrop */}
            <circle cx="60" cy="60" r="60" fill={`url(#${bgGradId})`} />
            <circle cx="94" cy="24" r="26" fill="#164a3e" opacity="0.08" />
            <circle cx="22" cy="94" r="20" fill="#a64b2a" opacity="0.06" />

            {/* Soft ground shadow behind shoulders */}
            <g className="biswa-head-group">
              {/* Shoulders & navy blazer */}
              <path
                d="M14 124 C16 96, 36 86, 60 86 C84 86, 104 96, 106 124 Z"
                fill={`url(#${blazerGradId})`}
                stroke="#121826"
                strokeWidth="2.2"
              />
              {/* Crisp white collared shirt V */}
              <path
                d="M46 86 L60 116 L74 86 Z"
                fill="#ffffff"
                stroke="#d6d1c8"
                strokeWidth="1.2"
              />
              {/* Blazer lapels */}
              <path
                d="M46 86 L36 104 L48 106 L58 118 L48 92 Z"
                fill="#1d2d49"
                stroke="#121826"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M74 86 L84 104 L72 106 L62 118 L72 92 Z"
                fill="#1d2d49"
                stroke="#121826"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              {/* Subtle emerald lapel pin / highlight */}
              <circle cx="43" cy="100" r="2.2" fill="#2e8b74" />
              {/* Shirt buttons */}
              <circle cx="60" cy="104" r="1.4" fill="#c9c4ba" />
              <circle cx="60" cy="112" r="1.4" fill="#c9c4ba" />

              {/* Shirt collar flaps */}
              <path
                d="M47 84 L54 96 L60 91 Z"
                fill="#ffffff"
                stroke="#cfc9bf"
                strokeWidth="1.1"
                strokeLinejoin="round"
              />
              <path
                d="M73 84 L66 96 L60 91 Z"
                fill="#ffffff"
                stroke="#cfc9bf"
                strokeWidth="1.1"
                strokeLinejoin="round"
              />

              {/* Neck */}
              <path
                d="M50 74 L50 88 C54 93, 66 93, 70 88 L70 74 Z"
                fill="#c7875d"
              />
              <path
                d="M50 74 C56 80, 64 80, 70 74 L70 79 C64 84, 56 84, 50 79 Z"
                fill="#b1724b"
                opacity="0.65"
              />

              {/* Ears */}
              <ellipse
                cx="34"
                cy="57"
                rx="5.2"
                ry="7.5"
                fill="#d4966c"
                stroke="#2b1e19"
                strokeWidth="1.8"
              />
              <path
                d="M33.2 54.5 C34.5 55.5, 34.5 58.5, 33 59.5"
                fill="none"
                stroke="#9e6440"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <ellipse
                cx="86"
                cy="57"
                rx="5.2"
                ry="7.5"
                fill="#d4966c"
                stroke="#2b1e19"
                strokeWidth="1.8"
              />
              <path
                d="M86.8 54.5 C85.5 55.5, 85.5 58.5, 87 59.5"
                fill="none"
                stroke="#9e6440"
                strokeWidth="1.2"
                strokeLinecap="round"
              />

              {/* Back hair volume */}
              <path
                d="M31 54 C28 34, 39 18, 60 17 C81 18, 92 34, 89 54 C87 48, 84 42, 81 36 L39 36 C36 42, 33 48, 31 54 Z"
                fill={`url(#${hairGradId})`}
              />

              {/* Anime face shape */}
              <path
                d="M36 45 C36 33, 47 26, 60 26 C73 26, 84 33, 84 45 L84 61 C84 74, 71 84, 60 84 C49 84, 36 74, 36 61 Z"
                fill={`url(#${skinGradId})`}
                stroke="#2b1e19"
                strokeWidth="2"
              />

              {/* Cel-shaded warm cheek blushes */}
              <ellipse cx="45.5" cy="61.5" rx="4.6" ry="2.4" fill="#d9755a" opacity="0.28" />
              <ellipse cx="74.5" cy="61.5" rx="4.6" ry="2.4" fill="#d9755a" opacity="0.28" />

              {/* Neatly trimmed beard & jawline contour */}
              <path
                d="M36.8 60 C38 74, 48.5 83.2, 60 83.2 C71.5 83.2, 82 74, 83.2 60 C82.5 64, 80.5 67.5, 78 69 C75 74.5, 67.8 77.8, 60 77.8 C52.2 77.8, 45 74.5, 42 69 C39.5 67.5, 37.5 64, 36.8 60 Z"
                fill="#1d1817"
                opacity="0.92"
              />
              {/* Subtle mustache */}
              <path
                d="M50.5 66.8 C54 64.6, 57.5 65.2, 60 66.4 C62.5 65.2, 66 64.6, 69.5 66.8 C67.2 68.3, 63 67.8, 60 67.2 C57 67.8, 52.8 68.3, 50.5 66.8 Z"
                fill="#1d1817"
                opacity="0.92"
              />
              {/* Chin patch cutout for anime beard definition */}
              <path
                d="M53.5 72.5 C56.5 73.5, 63.5 73.5, 66.5 72.5 C66 75.5, 63.2 77.2, 60 77.2 C56.8 77.2, 54 75.5, 53.5 72.5 Z"
                fill="#261f1e"
              />

              {/* Nose (minimal crisp anime stroke) */}
              <path
                d="M60 55.5 L58.4 61.5 C59.4 62.6, 61.2 62.5, 62 61.4"
                fill="none"
                stroke="#9a603d"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Eyebrows */}
              <path
                d="M42.5 47.2 C46 44.8, 50.8 44.6, 54.6 46.8"
                fill="none"
                stroke="#1d1817"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <path
                d="M65.4 46.8 C69.2 44.6, 74 44.8, 77.5 47.2"
                fill="none"
                stroke="#1d1817"
                strokeWidth="2.8"
                strokeLinecap="round"
              />

              {/* Eyes (normal/blinking vs happy arcs) */}
              {mood === "happy" ? (
                <g className="biswa-eyes-happy">
                  <path
                    d="M43.5 54.8 C45.8 50.2, 51.8 50.2, 54 54.8"
                    fill="none"
                    stroke="#1b1514"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M66 54.8 C68.2 50.2, 74.2 50.2, 76.5 54.8"
                    fill="none"
                    stroke="#1b1514"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                </g>
              ) : (
                <g className="biswa-eyes">
                  {/* Left eye */}
                  <ellipse cx="49" cy="54" rx="5.1" ry="4.9" fill="#ffffff" />
                  <circle cx="49.4" cy="54.2" r="3.4" fill="#2c1d16" />
                  <circle cx="49.5" cy="54.3" r="1.9" fill="#120d0c" />
                  <circle cx="47.8" cy="52.4" r="1.3" fill="#ffffff" />
                  <circle cx="51.1" cy="55.6" r="0.6" fill="#ffffff" opacity="0.8" />
                  <path
                    d="M43.2 51.6 C46.2 49.4, 51.8 49.4, 54.8 52.1"
                    fill="none"
                    stroke="#1b1514"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />

                  {/* Right eye */}
                  <ellipse cx="71" cy="54" rx="5.1" ry="4.9" fill="#ffffff" />
                  <circle cx="70.6" cy="54.2" r="3.4" fill="#2c1d16" />
                  <circle cx="70.5" cy="54.3" r="1.9" fill="#120d0c" />
                  <circle cx="69.2" cy="52.4" r="1.3" fill="#ffffff" />
                  <circle cx="72.3" cy="55.6" r="0.6" fill="#ffffff" opacity="0.8" />
                  <path
                    d="M65.2 52.1 C68.2 49.4, 73.8 49.4, 76.8 51.6"
                    fill="none"
                    stroke="#1b1514"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </g>
              )}

              {/* Mouth (smile vs talking vs thinking) */}
              {mood === "talking" ? (
                <g className="biswa-mouth-talking">
                  <ellipse
                    cx="60"
                    cy="70.6"
                    rx="5.2"
                    ry="3.6"
                    fill="#7d2e2b"
                    stroke="#2b1e19"
                    strokeWidth="1.4"
                  />
                  <path d="M56 68.8 H64" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
                </g>
              ) : mood === "thinking" ? (
                <path
                  d="M55.5 70.6 C58.2 69.8, 61.8 69.8, 64.2 70.4"
                  fill="none"
                  stroke="#3b231c"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M53.8 69.2 C57.2 72.4, 62.8 72.4, 66.2 69.2"
                  fill="none"
                  stroke="#3b231c"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
              )}

              {/* Dark wavy anime front hair swept to the side (matching profile.jpg) */}
              <path
                d="M32 50 C29 31, 41 16, 61 16 C79 16, 92 29, 88 50 C86 43, 81 36, 75 33 C72 39, 66 42, 59 42 C62 36, 63 32, 60 28 C55 37, 48 41, 41 42 C42 36, 43 32, 41 29 C37 35, 34 42, 32 50 Z"
                fill={`url(#${hairGradId})`}
                stroke="#110f10"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              {/* Soft anime hair sheen strokes */}
              <path
                d="M44 25 C51 20, 62 19, 71 22"
                fill="none"
                stroke="#574a46"
                strokeWidth="2.2"
                strokeLinecap="round"
                opacity="0.7"
              />
              <path
                d="M50 31 C56 27, 65 26, 74 28"
                fill="none"
                stroke="#4a3f3b"
                strokeWidth="1.4"
                strokeLinecap="round"
                opacity="0.65"
              />
              {/* Subtle side tufts */}
              <path
                d="M34 43 C32 49, 32 54, 34 57 C36 53, 37 48, 37 43 Z"
                fill="#181414"
              />
              <path
                d="M86 43 C88 49, 88 54, 86 57 C84 53, 83 48, 83 43 Z"
                fill="#181414"
              />
            </g>
          </g>
        </svg>
      </span>

      {/* Optional mood accents */}
      {showWave && mood === "idle" && (
        <span className="biswa-badge biswa-badge--wave" aria-hidden="true">
          👋
        </span>
      )}
      {mood === "thinking" && (
        <span className="biswa-badge biswa-badge--think" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      )}
      {mood === "happy" && (
        <span className="biswa-badge biswa-badge--sparkle" aria-hidden="true">
          ✦
        </span>
      )}
    </span>
  );
}
