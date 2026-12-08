export const theme = {
  colors: {
    primary: "#0B3D91",
    primaryDark: "#082B66",
    accent: "#F5A623",
    text: "#1A1A1A",
    textMuted: "#5A6473",
    bg: "#FFFFFF",
    bgAlt: "#F4F6FA",
    border: "#D9DEE7",
    success: "#1E8E3E",
    danger: "#C5221F",
    white: "#FFFFFF",
  },
  spacing: { xs: "4px", sm: "8px", md: "16px", lg: "24px", xl: "32px", xxl: "48px" },
  radii: { sm: "4px", md: "8px", lg: "12px", pill: "999px" },
  fonts: {
    body: "'Inter', system-ui, -apple-system, sans-serif",
    heading: "'Inter', system-ui, -apple-system, sans-serif",
  },
  breakpoints: { sm: "640px", md: "768px", lg: "1024px", xl: "1280px" },
} as const;

export type Theme = typeof theme;
