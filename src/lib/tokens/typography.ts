export const fontFamily = {
  display: "var(--font-display)",
  body: "var(--font-body)",
  mono: "var(--font-mono)",
} as const;

export const type = {
  eyebrow: { size: "12px", tracking: "0.16em", weight: 500 },
  h1: { size: "clamp(32px,5vw,60px)", lineHeight: 1.1 },
  h2: { size: "clamp(28px,4vw,44px)", lineHeight: 1.15 },
  h3: { size: "20px", lineHeight: 1.3 },
  lead: { size: "18px", lineHeight: 1.7 },
  body: { size: "16px", lineHeight: 1.65 },
  small: { size: "13.5px", lineHeight: 1.6 },
  mono: { size: "12.5px", lineHeight: 1.5 },
} as const;
