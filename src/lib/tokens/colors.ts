export const colors = {
  bg: "#05050a",
  ink: "#0a0a14",
  ink2: "#0d0d18",
  purple: "#9061f9",
  purple2: "#7c5cd6",
  blue: "#3b82f6",
  core: "#f3b8ff",
  gold: "#d4af37",
  danger: "#ef5b5b",
  success: "#22d3a8",
  text: "#f5f5f8",
  dim: "#9497a8",
  faint: "#55586a",
  line: "rgba(255,255,255,0.07)",
  lineStrong: "rgba(255,255,255,0.14)",
  lineP: "rgba(144,97,249,0.24)",
} as const;

export type ColorToken = keyof typeof colors;
