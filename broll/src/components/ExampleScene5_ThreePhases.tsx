import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { FiEye, FiTerminal, FiCpu } from "react-icons/fi";
import { BRAND } from "../theme";
import { Background } from "./Background";

const PHASES = [
  {
    letter: "V",
    label: "Visibility",
    desc: "See everything clearly",
    Icon: FiEye,
    delay: 10,
  },
  {
    letter: "C",
    label: "CLI",
    desc: "Speed and momentum",
    Icon: FiTerminal,
    delay: 20,
  },
  {
    letter: "S",
    label: "Skills",
    desc: "Built-in expertise",
    Icon: FiCpu,
    delay: 30,
  },
];

export const Scene5_ThreePhases: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleIn = spring({ frame, fps, config: { damping: 200 } });
  const subtitleIn = spring({ frame, fps, delay: 5, config: { damping: 200 } });

  // Connecting line between phases
  const lineProgress = interpolate(frame, [20, 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <Background pulseIntensity={0.12} />
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px 80px",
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
          Three Phases.{" "}
          <span style={{ color: BRAND.colors.accentYellow }}>Exact Order.</span>
        </div>

        <div
          style={{
            fontFamily: BRAND.font.family,
            fontSize: 22,
            fontWeight: BRAND.font.weights.light,
            color: BRAND.colors.whiteAlpha90,
            opacity: subtitleIn,
            marginBottom: 80,
          }}
        >
          The VCS process, in the order that matters.
        </div>

        {/* Phase cards */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 0,
            position: "relative",
          }}
        >
          {/* Connecting line behind cards */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: 100,
              right: 100,
              height: 3,
              background: BRAND.colors.whiteAlpha10,
              transform: "translateY(-50%)",
            }}
          >
            <div
              style={{
                width: `${lineProgress * 100}%`,
                height: "100%",
                background: BRAND.colors.accentYellow,
                boxShadow: "0 0 12px rgba(250, 204, 21, 0.4)",
              }}
            />
          </div>

          {PHASES.map(({ letter, label, desc, Icon, delay }, i) => {
            const cardIn = spring({
              frame,
              fps,
              delay,
              config: { damping: 15, stiffness: 200 },
            });

            return (
              <div
                key={letter}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  width: 320,
                  opacity: cardIn,
                  transform: `scale(${cardIn}) translateY(${interpolate(cardIn, [0, 1], [40, 0])}px)`,
                  position: "relative",
                  zIndex: 2,
                  marginLeft: i > 0 ? 60 : 0,
                }}
              >
                {/* Circle with letter */}
                <div
                  style={{
                    width: 100,
                    height: 100,
                    borderRadius: "50%",
                    background: BRAND.colors.black,
                    border: `3px solid ${BRAND.colors.accentYellow}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 20,
                    boxShadow: "0 0 30px rgba(250, 204, 21, 0.2)",
                  }}
                >
                  <span
                    style={{
                      fontFamily: BRAND.font.family,
                      fontSize: 48,
                      fontWeight: BRAND.font.weights.black,
                      color: BRAND.colors.accentYellow,
                    }}
                  >
                    {letter}
                  </span>
                </div>

                {/* Label */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    marginBottom: 8,
                  }}
                >
                  <Icon size={20} color={BRAND.colors.accentYellow} />
                  <span
                    style={{
                      fontFamily: BRAND.font.family,
                      fontSize: 24,
                      fontWeight: BRAND.font.weights.bold,
                      color: BRAND.colors.white,
                    }}
                  >
                    {label}
                  </span>
                </div>

                {/* Description */}
                <span
                  style={{
                    fontFamily: BRAND.font.family,
                    fontSize: 17,
                    fontWeight: BRAND.font.weights.regular,
                    color: BRAND.colors.textGray,
                    textAlign: "center",
                  }}
                >
                  {desc}
                </span>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
