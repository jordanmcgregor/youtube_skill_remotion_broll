import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { FiArrowRight } from "react-icons/fi";
import { BRAND } from "../theme";
import { Background } from "./Background";

const STEPS = [
  { char: "V", subtitle: "Foundation" },
  { char: "C", subtitle: "Motor" },
  { char: "S", subtitle: "Brains" },
];

export const Scene6_VCSSequential: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      <Background pulseIntensity={0.18} />
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 0,
        }}
      >
        {STEPS.map(({ char, subtitle }, i) => {
          const letterIn = spring({
            frame,
            fps,
            delay: i * 15,
            config: { damping: 15, stiffness: 180 },
          });

          // Arrow entrance (between letters)
          const arrowIn =
            i < STEPS.length - 1
              ? spring({
                  frame,
                  fps,
                  delay: i * 15 + 10,
                  config: { damping: 200 },
                })
              : 0;

          // Glow pulse on the active letter
          const glowPulse = interpolate(
            frame,
            [i * 15 + 5, i * 15 + 20, i * 15 + 35],
            [0, 0.5, 0.2],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );

          return (
            <React.Fragment key={char}>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  opacity: letterIn,
                  transform: `scale(${letterIn})`,
                }}
              >
                <div
                  style={{
                    fontFamily: BRAND.font.family,
                    fontSize: 180,
                    fontWeight: BRAND.font.weights.black,
                    color: BRAND.colors.white,
                    lineHeight: 1,
                    textShadow: `0 0 60px rgba(250, 204, 21, ${glowPulse})`,
                  }}
                >
                  {char}
                </div>
                <div
                  style={{
                    fontFamily: BRAND.font.family,
                    fontSize: 22,
                    fontWeight: BRAND.font.weights.semibold,
                    color: BRAND.colors.accentYellow,
                    letterSpacing: 4,
                    textTransform: "uppercase",
                    marginTop: 8,
                  }}
                >
                  {subtitle}
                </div>
              </div>

              {i < STEPS.length - 1 && (
                <div
                  style={{
                    opacity: arrowIn,
                    transform: `translateX(${interpolate(arrowIn, [0, 1], [-20, 0])}px)`,
                    margin: "0 40px",
                    marginBottom: 30,
                  }}
                >
                  <FiArrowRight
                    size={48}
                    color={BRAND.colors.accentYellow}
                    strokeWidth={3}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
