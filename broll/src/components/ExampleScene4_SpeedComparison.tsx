import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { FiTrendingDown, FiTrendingUp } from "react-icons/fi";
import { BRAND } from "../theme";
import { Background } from "./Background";
import { GlassCard } from "./GlassCard";

const METHODS = [
  { label: "Other AI Methods", time: 5.2, verdict: "Slower than manual", icon: FiTrendingDown, color: BRAND.colors.red },
  { label: "Manual Build", time: 4.5, verdict: "The baseline", icon: FiTrendingDown, color: BRAND.colors.textGray },
  { label: "VCS Setup", time: 0.5, verdict: "Just makes sense", icon: FiTrendingUp, color: BRAND.colors.accentYellow },
];

const MAX_TIME = 6;

export const Scene4_SpeedComparison: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleIn = spring({ frame, fps, config: { damping: 200 } });
  const subtitleIn = spring({ frame, fps, delay: 8, config: { damping: 200 } });

  return (
    <AbsoluteFill>
      <Background />
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px 100px",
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
            marginBottom: 8,
          }}
        >
          I Tried Other Ways
        </div>
        <div
          style={{
            fontFamily: BRAND.font.family,
            fontSize: 24,
            fontWeight: BRAND.font.weights.light,
            color: BRAND.colors.whiteAlpha90,
            opacity: subtitleIn,
            marginBottom: 50,
          }}
        >
          They were actually slower than building from scratch.
        </div>

        {/* Horizontal bar chart comparison */}
        <GlassCard style={{ width: "100%", maxWidth: 950 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
            {METHODS.map((method, i) => {
              const barIn = spring({
                frame,
                fps,
                delay: 15 + i * 10,
                config: { damping: 200 },
              });
              const widthPct = (method.time / MAX_TIME) * 100;
              const displayTime =
                Math.round(
                  interpolate(barIn, [0, 1], [0, method.time]) * 10
                ) / 10;
              const Icon = method.icon;

              return (
                <div key={method.label}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 10,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        fontFamily: BRAND.font.family,
                        fontSize: 20,
                        fontWeight: BRAND.font.weights.semibold,
                        color: method.color,
                      }}
                    >
                      <Icon size={20} />
                      <span>{method.label}</span>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: BRAND.font.family,
                          fontSize: 18,
                          fontWeight: BRAND.font.weights.regular,
                          color: BRAND.colors.textGray,
                          fontStyle: "italic",
                        }}
                      >
                        {method.verdict}
                      </span>
                      <span
                        style={{
                          fontFamily: BRAND.font.family,
                          fontSize: 22,
                          fontWeight: BRAND.font.weights.bold,
                          color: method.color,
                        }}
                      >
                        {displayTime}h
                      </span>
                    </div>
                  </div>
                  <div
                    style={{
                      width: "100%",
                      height: 40,
                      borderRadius: 8,
                      background: BRAND.colors.whiteAlpha05,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${widthPct * barIn}%`,
                        height: "100%",
                        borderRadius: 8,
                        background:
                          i === 2
                            ? `linear-gradient(90deg, ${BRAND.colors.accentYellow}, #fde047)`
                            : method.color,
                        boxShadow:
                          i === 2
                            ? "0 0 24px rgba(250, 204, 21, 0.4)"
                            : "none",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </GlassCard>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
