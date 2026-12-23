export const theme = {
  colors: {
    primary: "#0B2D6B",
    primaryDark: "#082355",
    primaryLight: "#EAF0FA",
    accent: "#FF7A00",
    accentLight: "#FFF4E6",
    text: "#1A1A1A",
    textMuted: "#5A6473",
    textLight: "#8A94A3",
    bg: "#FFFFFF",
    bgAlt: "#E5E7EB",
    border: "#E5E7EB",
    success: "#1E8E3E",
    successLight: "#E9F5EC",
    danger: "#C5221F",
    dangerLight: "#FBEAE9",
    white: "#FFFFFF",
    overlay: "rgba(11, 45, 107, 0.85)",
  },
  spacing: { xs: "4px", sm: "8px", md: "16px", lg: "24px", xl: "32px", xxl: "48px", xxxl: "64px" },
  radii: { sm: "4px", md: "8px", lg: "12px", xl: "16px", pill: "999px" },
  shadows: { sm: "0 1px 3px rgba(0,0,0,0.08)", md: "0 4px 12px rgba(0,0,0,0.06)", lg: "0 20px 40px rgba(0,0,0,0.12)" },
  fonts: {
    body: "'Inter', system-ui, -apple-system, sans-serif",
    heading: "'Inter', system-ui, -apple-system, sans-serif",
  },
  breakpoints: { sm: "640px", md: "768px", lg: "1024px", xl: "1280px" },
} as const;

export type Theme = typeof theme;
