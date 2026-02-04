import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { FiSettings } from "react-icons/fi";
import { BRAND } from "../theme";
import { Background } from "./Background";

const LETTERS = [
  { char: "V", delay: 0 },
  { char: "C", delay: 8 },
  { char: "S", delay: 16 },
];

export const Scene2_VCSReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // "The Setup" label
  const labelIn = spring({ frame, fps, config: { damping: 200 } });

  // Underline wipe
  const lineProgress = interpolate(frame, [30, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtitle
  const subIn = spring({ frame, fps, delay: 35, config: { damping: 200 } });

  return (
    <AbsoluteFill>
      <Background pulseIntensity={0.2} />
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Top label */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginBottom: 24,
            opacity: labelIn,
            transform: `translateY(${interpolate(labelIn, [0, 1], [-30, 0])}px)`,
          }}
        >
          <FiSettings size={28} color={BRAND.colors.accentYellow} />
          <span
            style={{
              fontFamily: BRAND.font.family,
              fontSize: 24,
              fontWeight: BRAND.font.weights.semibold,
              color: BRAND.colors.accentYellow,
              letterSpacing: 6,
              textTransform: "uppercase",
            }}
          >
            The Setup
          </span>
        </div>

        {/* VCS Letters */}
        <div style={{ display: "flex", gap: 24, marginBottom: 16 }}>
          {LETTERS.map(({ char, delay }) => {
            const letterIn = spring({
              frame,
              fps,
              delay: delay + 5,
              config: { damping: 12, stiffness: 200 },
            });

            return (
              <div
                key={char}
                style={{
                  fontFamily: BRAND.font.family,
                  fontSize: 200,
                  fontWeight: BRAND.font.weights.black,
                  color: BRAND.colors.white,
                  lineHeight: 1,
                  opacity: letterIn,
                  transform: `scale(${letterIn}) translateY(${interpolate(letterIn, [0, 1], [60, 0])}px)`,
                  textShadow: `0 0 80px rgba(250, 204, 21, ${interpolate(letterIn, [0, 1], [0, 0.3])})`,
                }}
              >
                {char}
              </div>
            );
          })}
        </div>

        {/* Yellow underline wipe */}
        <div
          style={{
            width: 500,
            height: 6,
            borderRadius: 3,
            background: BRAND.colors.whiteAlpha10,
            overflow: "hidden",
            marginBottom: 30,
          }}
        >
          <div
            style={{
              width: `${lineProgress * 100}%`,
              height: "100%",
              background: BRAND.colors.accentYellow,
              borderRadius: 3,
              boxShadow: `0 0 20px rgba(250, 204, 21, 0.5)`,
            }}
          />
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontFamily: BRAND.font.family,
            fontSize: 28,
            fontWeight: BRAND.font.weights.light,
            color: BRAND.colors.whiteAlpha90,
            opacity: subIn,
            transform: `translateY(${interpolate(subIn, [0, 1], [20, 0])}px)`,
            textAlign: "center",
          }}
        >
          A very specific setup that changes everything.
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
