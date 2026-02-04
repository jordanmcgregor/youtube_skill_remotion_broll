export const BRAND = {
  colors: {
    accentYellow: "#facc15",
    black: "#000000",
    white: "#ffffff",
    textBlack: "#1a1a1a",
    textLight: "#e2e8f0",
    textGray: "#4b5563",
    red: "#ef4444",
    green: "#22c55e",
    yellowAlpha08: "rgba(250, 204, 21, 0.08)",
    yellowAlpha20: "rgba(250, 204, 21, 0.2)",
    yellowAlpha30: "rgba(250, 204, 21, 0.3)",
    yellowAlpha15: "rgba(250, 204, 21, 0.15)",
    whiteAlpha10: "rgba(255, 255, 255, 0.1)",
    whiteAlpha05: "rgba(255, 255, 255, 0.05)",
    whiteAlpha90: "rgba(255, 255, 255, 0.9)",
  },
  font: {
    family: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    weights: {
      light: 300,
      regular: 400,
      semibold: 600,
      bold: 700,
      black: 900,
    },
  },
} as const;

export const VIDEO = {
  width: 1920,
  height: 1080,
  fps: 30,
} as const;
