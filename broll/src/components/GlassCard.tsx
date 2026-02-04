import React from "react";
import { BRAND } from "../theme";

type GlassCardProps = {
  children: React.ReactNode;
  borderColor?: string;
  style?: React.CSSProperties;
};

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  borderColor = BRAND.colors.yellowAlpha20,
  style,
}) => {
  return (
    <div
      style={{
        background: "rgba(255, 255, 255, 0.03)",
        backdropFilter: "blur(30px)",
        border: `1px solid ${borderColor}`,
        borderLeft: `4px solid ${BRAND.colors.accentYellow}`,
        borderRadius: 16,
        boxShadow: "0 12px 48px rgba(0, 0, 0, 0.3)",
        padding: "40px 48px",
        ...style,
      }}
    >
      {children}
    </div>
  );
};
