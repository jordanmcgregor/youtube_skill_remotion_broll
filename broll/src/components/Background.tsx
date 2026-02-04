import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { BRAND } from "../theme";

export const Background: React.FC<{ pulseIntensity?: number }> = ({
  pulseIntensity = 0.15,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const breathe = interpolate(
    frame,
    [0, 3 * fps, 6 * fps],
    [pulseIntensity, pulseIntensity * 1.3, pulseIntensity],
    { extrapolateRight: "extend" }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.colors.black,
      }}
    >
      {/* Ambient yellow glow */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: "120%",
          height: "120%",
          transform: "translate(-50%, -50%)",
          background: `radial-gradient(circle at 50% 50%, rgba(250, 204, 21, ${breathe}), transparent 70%)`,
          filter: "blur(120px)",
        }}
      />
      {/* Subtle grid lines */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(${BRAND.colors.whiteAlpha05} 1px, transparent 1px),
            linear-gradient(90deg, ${BRAND.colors.whiteAlpha05} 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
          opacity: 0.4,
        }}
      />
    </AbsoluteFill>
  );
};
