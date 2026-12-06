export const theme = {
  colors: {
    background: "#090D0B",
    surface: "#1F2C26",
    surfaceElevated: "#293832",
    primary: "#7CCB9A",
    primarySoft: "#30463A",
    text: "#F5F3EE",
    muted: "#B8C0BB",
    border: "#344139",
    success: "#7CCB9A",
    inactive: "#9AA29D",
  },
  spacing: { xs: 6, sm: 10, md: 16, lg: 24, xl: 32 },
  radius: { md: 14, lg: 20 },
  typography: { body: 15, title: 22, heading: 30, caption: 12 },
};

export type Theme = typeof theme;
