import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { FiClock, FiZap } from "react-icons/fi";
import { BRAND } from "../theme";
import { Background } from "./Background";
import { GlassCard } from "./GlassCard";

const BAR_DATA = [
  { label: "Manual Build", hours: 4.5, color: BRAND.colors.textGray },
  { label: "With VCS Setup", hours: 0.5, color: BRAND.colors.accentYellow },
];

const MAX_HOURS = 5;

export const Scene1_TimeSavings: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title entrance
  const titleIn = spring({ frame, fps, config: { damping: 200 } });

  // Subtitle entrance
  const subtitleIn = spring({
    frame,
    fps,
    delay: 8,
    config: { damping: 200 },
  });

  // Bar animations staggered
  const bar0 = spring({ frame, fps, delay: 15, config: { damping: 200 } });
  const bar1 = spring({ frame, fps, delay: 25, config: { damping: 20, stiffness: 200 } });

  // Time label counter
  const countProgress = interpolate(frame, [15, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // "9x faster" badge entrance
  const badgeIn = spring({ frame, fps, delay: 40, config: { damping: 8 } });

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
            display: "flex",
            alignItems: "center",
            gap: 20,
            opacity: titleIn,
            transform: `translateY(${interpolate(titleIn, [0, 1], [40, 0])}px)`,
            marginBottom: 12,
          }}
        >
          <FiClock
            size={48}
            color={BRAND.colors.accentYellow}
            style={{ flexShrink: 0 }}
          />
          <span
            style={{
              fontFamily: BRAND.font.family,
              fontSize: 56,
              fontWeight: BRAND.font.weights.black,
              color: BRAND.colors.white,
              letterSpacing: -1,
            }}
          >
            Build Workflows in{" "}
            <span style={{ color: BRAND.colors.accentYellow }}>Minutes</span>
          </span>
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontFamily: BRAND.font.family,
            fontSize: 26,
            fontWeight: BRAND.font.weights.light,
            color: BRAND.colors.whiteAlpha90,
            opacity: subtitleIn,
            transform: `translateY(${interpolate(subtitleIn, [0, 1], [20, 0])}px)`,
            marginBottom: 60,
          }}
        >
          Not hours. Not days. Minutes.
        </div>

        {/* Bar chart */}
        <GlassCard style={{ width: "100%", maxWidth: 900 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
            {BAR_DATA.map((item, i) => {
              const barProgress = i === 0 ? bar0 : bar1;
              const widthPct = (item.hours / MAX_HOURS) * 100;
              const displayHours =
                i === 0
                  ? Math.round(countProgress * item.hours * 10) / 10
                  : Math.round(countProgress * item.hours * 10) / 10;

              return (
                <div key={item.label}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: 12,
                      fontFamily: BRAND.font.family,
                      fontSize: 20,
                      fontWeight: BRAND.font.weights.semibold,
                      color: BRAND.colors.textLight,
                    }}
                  >
                    <span>{item.label}</span>
                    <span
                      style={{
                        color:
                          i === 1
                            ? BRAND.colors.accentYellow
                            : BRAND.colors.textLight,
                      }}
                    >
                      {displayHours}h
                    </span>
                  </div>
                  <div
                    style={{
                      width: "100%",
                      height: 48,
                      borderRadius: 8,
                      background: BRAND.colors.whiteAlpha05,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${widthPct * barProgress}%`,
                        height: "100%",
                        borderRadius: 8,
                        background:
                          i === 1
                            ? `linear-gradient(90deg, ${BRAND.colors.accentYellow}, #fde047)`
                            : item.color,
                        boxShadow:
                          i === 1
                            ? `0 0 20px rgba(250, 204, 21, 0.3)`
                            : "none",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </GlassCard>

        {/* 9x faster badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginTop: 40,
            opacity: badgeIn,
            transform: `scale(${badgeIn})`,
          }}
        >
          <FiZap size={32} color={BRAND.colors.accentYellow} />
          <span
            style={{
              fontFamily: BRAND.font.family,
              fontSize: 36,
              fontWeight: BRAND.font.weights.black,
              color: BRAND.colors.accentYellow,
            }}
          >
            9x Faster
          </span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
