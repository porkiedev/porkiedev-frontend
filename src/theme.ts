import { theme, type ThemeConfig } from "antd";

// Keep in sync with the custom properties at the top of index.css.
export const palette = {
  bg: "#0f0e0d",
  surface: "#171514",
  line: "#2b2825",
  text: "#e9e4dc",
  muted: "#a39b90",
  accent: "#f29b1d", // orange-gold
  accentHot: "#e0623a", // hover: orange heating toward red
  burgundy: "#7a1f2b",
  red: "#c94a3a",
};

export const fonts = {
  sans: 'Inter, system-ui, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  mono: 'ui-monospace, "JetBrains Mono", "Cascadia Code", "SF Mono", Menlo, Consolas, monospace',
};

export const antdTheme: ThemeConfig = {
  algorithm: theme.darkAlgorithm,
  token: {
    colorPrimary: palette.accent,
    colorInfo: palette.accent,
    colorLink: palette.accent,
    colorLinkHover: palette.accentHot,
    colorLinkActive: palette.red,
    colorError: palette.red,
    colorBgBase: palette.bg,
    colorBgLayout: palette.bg,
    colorBgContainer: palette.surface,
    colorBorder: palette.line,
    colorBorderSecondary: palette.line,
    colorSplit: palette.line,
    colorText: palette.text,
    colorTextSecondary: palette.muted,
    colorTextDescription: palette.muted,
    fontFamily: fonts.sans,
    fontFamilyCode: fonts.mono,
    fontSize: 15,
    borderRadius: 2,
    borderRadiusLG: 2,
  },
  components: {
    Collapse: {
      headerBg: "transparent",
      contentBg: "transparent",
      headerPadding: "12px 0",
      contentPadding: "4px 0 16px 18px",
    },
    List: {
      itemPaddingSM: "8px 0",
    },
  },
};
