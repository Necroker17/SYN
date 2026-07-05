export const ease = {
  out: [0.2, 0.8, 0.2, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
};

export const duration = {
  fast: 0.3,
  base: 0.6,
  slow: 0.9,
  reveal: 0.8,
};

export const reveal = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0 },
};

export const staggerChildren = (amount = 0.08) => ({
  visible: { transition: { staggerChildren: amount } },
});
