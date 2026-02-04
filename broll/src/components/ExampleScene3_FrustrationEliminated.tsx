import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { FiShield, FiAlertTriangle } from "react-icons/fi";
import { BRAND } from "../theme";
import { Background } from "./Background";
import { GlassCard } from "./GlassCard";

const FRUSTRATIONS = [
  "Broken workflows",
  "Wrong node configs",
  "Wasted hours debugging",
  "Starting over from scratch",
];

export const Scene3_FrustrationEliminated: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleIn = spring({ frame, fps, config: { damping: 200 } });

  // Shield icon entrance
  const shieldIn = spring({
    frame,
    fps,
    delay: 10,
    config: { damping: 12, stiffness: 200 },
  });

  // Promise text
  const promiseIn = spring({
    frame,
    fps,
    delay: 50,
    config: { damping: 200 },
  });

  return (
    <AbsoluteFill>
      <Background />
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px 120px",
        }}
      >
        {/* Title */}
        <div
          style={{
            fontFamily: BRAND.font.family,
            fontSize: 52,
            fontWeight: BRAND.font.weights.black,
            color: BRAND.colors.white,
            opacity: titleIn,
            transform: `translateY(${interpolate(titleIn, [0, 1], [30, 0])}px)`,
            marginBottom: 50,
            textAlign: "center",
          }}
        >
          Avoid{" "}
          <span style={{ color: BRAND.colors.red }}>A Lot</span>{" "}
          of Frustration
        </div>

        {/* Frustrations grid */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 20,
            justifyContent: "center",
            maxWidth: 900,
            marginBottom: 50,
          }}
        >
          {FRUSTRATIONS.map((text, i) => {
            const itemIn = spring({
              frame,
              fps,
              delay: 15 + i * 6,
              config: { damping: 200 },
            });

            // Strikethrough animation
            const strikeProgress = interpolate(
              frame,
              [35 + i * 5, 45 + i * 5],
              [0, 100],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );

            return (
              <GlassCard
                key={text}
                borderColor={BRAND.colors.whiteAlpha10}
                style={{
                  padding: "20px 32px",
                  opacity: itemIn,
                  transform: `translateY(${interpolate(itemIn, [0, 1], [20, 0])}px)`,
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <FiAlertTriangle
                    size={22}
                    color={BRAND.colors.red}
                    style={{ flexShrink: 0 }}
                  />
                  <span
                    style={{
                      fontFamily: BRAND.font.family,
                      fontSize: 20,
                      fontWeight: BRAND.font.weights.semibold,
                      color: BRAND.colors.textLight,
                    }}
                  >
                    {text}
                  </span>
                </div>
                {/* Strikethrough line */}
                <div
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: 20,
                    width: `${strikeProgress}%`,
                    height: 3,
                    background: BRAND.colors.red,
                    borderRadius: 2,
                    opacity: 0.8,
                  }}
                />
              </GlassCard>
            );
          })}
        </div>

        {/* Shield + Promise */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            opacity: promiseIn,
            transform: `scale(${interpolate(promiseIn, [0, 1], [0.8, 1])})`,
          }}
        >
          <FiShield
            size={44}
            color={BRAND.colors.accentYellow}
            style={{
              transform: `scale(${shieldIn})`,
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontFamily: BRAND.font.family,
              fontSize: 30,
              fontWeight: BRAND.font.weights.bold,
              color: BRAND.colors.accentYellow,
            }}
          >
            The VCS setup eliminates all of this.
          </span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
