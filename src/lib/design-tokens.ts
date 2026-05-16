export const designTokens = {
  colors: {
    background: "var(--color-sky-50)",
    surface: "var(--color-white)",
    primary: "var(--color-blue-600)",
    accent: "var(--color-yellow-300)",
    success: "var(--color-green-400)",
    danger: "var(--color-coral-400)",
    text: "var(--color-slate-900)",
    textMuted: "var(--color-slate-700)",
  },
  radius: {
    sm: "var(--radius-sm)",
    md: "var(--radius-md)",
    lg: "var(--radius-lg)",
    xl: "var(--radius-xl)",
  },
} as const;

export type DesignTokens = typeof designTokens;
