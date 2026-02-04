import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { FiAlertCircle, FiCpu } from "react-icons/fi";
import { BRAND } from "../theme";
import { Background } from "./Background";

export const Scene7_SPhaseEmphasis: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // "Each phase is necessary" text
  const necessaryIn = spring({ frame, fps, config: { damping: 200 } });

  // Big S letter
  const sIn = spring({
    frame,
    fps,
    delay: 15,
    config: { damping: 12, stiffness: 150 },
  });

  // Warning text
  const warningIn = spring({
    frame,
    fps,
    delay: 30,
    config: { damping: 200 },
  });

  // "Completely worthless" emphasis
  const worthlessIn = spring({
    frame,
    fps,
    delay: 40,
    config: { damping: 8 },
  });

  // Pulsing glow on S
  const glowPulse = interpolate(
    frame,
    [20, 40, 60, 80, 100],
    [0, 0.6, 0.3, 0.6, 0.3],
    { extrapolateRight: "extend" }
  );

  // Ring pulse
  const ringScale = interpolate(frame, [15, 50], [0.8, 1.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ringOpacity = interpolate(frame, [15, 50], [0.4, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <Background pulseIntensity={0.25} />
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* "Each phase is necessary" */}
        <div
          style={{
            fontFamily: BRAND.font.family,
            fontSize: 30,
            fontWeight: BRAND.font.weights.semibold,
            color: BRAND.colors.whiteAlpha90,
            opacity: necessaryIn,
            transform: `translateY(${interpolate(necessaryIn, [0, 1], [20, 0])}px)`,
            marginBottom: 40,
          }}
        >
          Each phase is absolutely necessary.
        </div>

        {/* Big S with glow */}
        <div
          style={{
            position: "relative",
            marginBottom: 40,
          }}
        >
          {/* Pulse ring */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              width: 220,
              height: 220,
              borderRadius: "50%",
              border: `2px solid ${BRAND.colors.accentYellow}`,
              transform: `translate(-50%, -50%) scale(${ringScale})`,
              opacity: ringOpacity,
            }}
          />
          <div
            style={{
              width: 180,
              height: 180,
              borderRadius: "50%",
              background: BRAND.colors.black,
              border: `4px solid ${BRAND.colors.accentYellow}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: `0 0 60px rgba(250, 204, 21, ${glowPulse})`,
              opacity: sIn,
              transform: `scale(${sIn})`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <FiCpu
                size={28}
                color={BRAND.colors.accentYellow}
                style={{ marginTop: -60, marginRight: -14 }}
              />
              <span
                style={{
                  fontFamily: BRAND.font.family,
                  fontSize: 120,
                  fontWeight: BRAND.font.weights.black,
                  color: BRAND.colors.accentYellow,
                  lineHeight: 1,
                }}
              >
                S
              </span>
            </div>
          </div>
        </div>

        {/* Warning */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            opacity: warningIn,
            transform: `translateY(${interpolate(warningIn, [0, 1], [20, 0])}px)`,
            marginBottom: 16,
          }}
        >
          <FiAlertCircle size={28} color={BRAND.colors.red} />
          <span
            style={{
              fontFamily: BRAND.font.family,
              fontSize: 26,
              fontWeight: BRAND.font.weights.semibold,
              color: BRAND.colors.whiteAlpha90,
            }}
          >
            Without the S phase...
          </span>
        </div>

        {/* "Completely worthless" */}
        <div
          style={{
            fontFamily: BRAND.font.family,
            fontSize: 44,
            fontWeight: BRAND.font.weights.black,
            color: BRAND.colors.red,
            opacity: worthlessIn,
            transform: `scale(${interpolate(worthlessIn, [0, 1], [1.3, 1])})`,
            letterSpacing: 2,
          }}
        >
          COMPLETELY WORTHLESS
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
