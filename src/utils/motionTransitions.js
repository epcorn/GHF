
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: [0.25, 1, 0.5, 1],
      type: "spring",
      stiffness: 260,
      mass: 0.8,
      damping: 12,
    },
  },
};

export const heroImgVariant = {
  hidden: { scale: 1.2, opacity: 1 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { duration: 1.2, ease: [1, 1, 1, 1] },
  },
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -36 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 1.15,
      delay: 0.3,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const fadeInRight = {
  hidden: { opacity: 0, x: 16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.85, delay: 0.35, ease: [0.25, 1, 0.5, 1] },
  },
};

const fadeinTtB = {
  hidden: { opacity: 0, y: -28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.5,
      delay: 0.40,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const fadeinBtT = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.1,
      delay: 0.35,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const wordContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.22,
      delayChildren: 0.05,
    },
  },
};

const wordItem = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const CARD_FILL_COLORS = [
  "#15803d",
  "#0284c7",
  "#d97706",
  "#7c3aed",
  "#dc2626",
  "#0d9488",
];
export {
  containerVariants,
  fadeInLeft,
  fadeInRight,
  cardVariants,
  fadeinTtB,
  fadeinBtT,
  wordContainer,
  wordItem,
  CARD_FILL_COLORS,
};
