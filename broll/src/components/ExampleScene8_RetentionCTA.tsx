import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { FiPlay, FiCheckCircle } from "react-icons/fi";
import { BRAND } from "../theme";
import { Background } from "./Background";
import { GlassCard } from "./GlassCard";

const PHASE_ITEMS = [
  { letter: "V", label: "Visibility", checked: true },
  { letter: "C", label: "CLI", checked: false },
  { letter: "S", label: "Skills", checked: false },
];

export const Scene8_RetentionCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleIn = spring({ frame, fps, config: { damping: 200 } });
  const cardIn = spring({ frame, fps, delay: 10, config: { damping: 200 } });
  const ctaIn = spring({
    frame,
    fps,
    delay: 35,
    config: { damping: 15, stiffness: 200 },
  });

  // Phase 1 highlight pulse
  const phase1Glow = interpolate(
    frame,
    [40, 55, 70, 85],
    [0.2, 0.5, 0.2, 0.5],
    { extrapolateRight: "extend" }
  );

  return (
    <AbsoluteFill>
      <Background pulseIntensity={0.15} />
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
            fontSize: 48,
            fontWeight: BRAND.font.weights.black,
            color: BRAND.colors.white,
            opacity: titleIn,
            transform: `translateY(${interpolate(titleIn, [0, 1], [30, 0])}px)`,
            marginBottom: 12,
            textAlign: "center",
          }}
        >
          Stay for{" "}
          <span style={{ color: BRAND.colors.accentYellow }}>All Three</span>
        </div>

        <div
          style={{
            fontFamily: BRAND.font.family,
            fontSize: 22,
            fontWeight: BRAND.font.weights.light,
            color: BRAND.colors.whiteAlpha90,
            opacity: titleIn,
            marginBottom: 50,
          }}
        >
          That's where it all comes together.
        </div>

        {/* Phase checklist */}
        <GlassCard
          style={{
            opacity: cardIn,
            transform: `translateY(${interpolate(cardIn, [0, 1], [30, 0])}px)`,
            width: "100%",
            maxWidth: 520,
            marginBottom: 50,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {PHASE_ITEMS.map(({ letter, label, checked }, i) => {
              const itemIn = spring({
                frame,
                fps,
                delay: 15 + i * 8,
                config: { damping: 200 },
              });

              const isFirst = i === 0;

              return (
                <div
                  key={letter}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 18,
                    opacity: itemIn,
                    transform: `translateX(${interpolate(itemIn, [0, 1], [30, 0])}px)`,
                  }}
                >
                  {/* Circle with letter */}
                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: "50%",
                      background: isFirst
                        ? BRAND.colors.accentYellow
                        : "transparent",
                      border: `2px solid ${isFirst ? BRAND.colors.accentYellow : BRAND.colors.whiteAlpha10}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: isFirst
                        ? `0 0 20px rgba(250, 204, 21, ${phase1Glow})`
                        : "none",
                      flexShrink: 0,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: BRAND.font.family,
                        fontSize: 24,
                        fontWeight: BRAND.font.weights.black,
                        color: isFirst
                          ? BRAND.colors.black
                          : BRAND.colors.textGray,
                      }}
                    >
                      {letter}
                    </span>
                  </div>

                  {/* Label */}
                  <span
                    style={{
                      fontFamily: BRAND.font.family,
                      fontSize: 24,
                      fontWeight: isFirst
                        ? BRAND.font.weights.bold
                        : BRAND.font.weights.regular,
                      color: isFirst
                        ? BRAND.colors.white
                        : BRAND.colors.textGray,
                    }}
                  >
                    Phase {letter}: {label}
                  </span>

                  {/* Check mark for completed */}
                  {checked && (
                    <FiCheckCircle
                      size={24}
                      color={BRAND.colors.green}
                      style={{ marginLeft: "auto", flexShrink: 0 }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </GlassCard>

        {/* CTA button */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            background: BRAND.colors.accentYellow,
            padding: "18px 48px",
            borderRadius: 12,
            opacity: ctaIn,
            transform: `scale(${ctaIn})`,
            boxShadow: "0 8px 32px rgba(250, 204, 21, 0.3)",
          }}
        >
          <FiPlay
            size={28}
            color={BRAND.colors.black}
            fill={BRAND.colors.black}
          />
          <span
            style={{
              fontFamily: BRAND.font.family,
              fontSize: 28,
              fontWeight: BRAND.font.weights.black,
              color: BRAND.colors.black,
            }}
          >
            Phase One
          </span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
