export const tapBounce = {
  whileTap: { scale: 0.96, y: 1 },
  transition: { type: "spring", stiffness: 360, damping: 24 },
} as const;

export const cardHover = {
  whileHover: { y: -2 },
  whileTap: { scale: 0.985 },
  transition: { duration: 0.16 },
} as const;

export const celebrateTransition = {
  duration: 0.6,
  ease: "easeOut",
} as const;
