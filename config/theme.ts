// Global theme configuration used for potential runtime usage or external configurations.
// Base styling tokens for the digital agency template.

export const theme = {
  colors: {
    background: {
      default: "#080c14",
      alt: "#0d1422",
      deep: "#111827",
    },
    surface: {
      default: "#141d2e",
      hover: "#1a2540",
    },
    border: "rgba(255, 255, 255, 0.07)",
    accent: {
      primary: "#4f6ef7",
      secondary: "#8b5cf6",
    },
    text: {
      primary: "#e8eaf6",
      muted: "#8892a4",
    },
  },
  gradients: {
    primary: "linear-gradient(135deg, #4f6ef7, #8b5cf6)",
    soft: "linear-gradient(135deg, rgba(79,110,247,0.15), rgba(139,92,246,0.15))",
  },
  radius: {
    base: "14px",
    lg: "22px",
  },
  shadows: {
    default: "0 8px 40px rgba(0,0,0,0.45)",
    glow: "0 0 40px rgba(79,110,247,0.25)",
  },
  layout: {
    navHeight: "70px",
  },
  animation: {
    transition: "0.25s cubic-bezier(0.4, 0, 0.2, 1)",
  },
} as const;
