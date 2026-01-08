import { Variants } from 'framer-motion';

// Fade up animation for sections
export const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// Stagger container for child animations
export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

// Card hover animation
export const cardHoverVariants: Variants = {
  initial: {
    y: 0,
    boxShadow: '0 2px 8px rgba(0,0,0,0.04), 0 4px 24px rgba(0,0,0,0.06)',
  },
  hover: {
    y: -8,
    boxShadow: '0 4px 12px rgba(0,0,0,0.06), 0 8px 32px rgba(0,0,0,0.1)',
    transition: {
      duration: 0.3,
      ease: 'easeOut',
    },
  },
};

// Hero text sequential animation
export const heroTextVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

// Float animation for graphics
export const floatVariants: Variants = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 6,
      ease: 'easeInOut',
      repeat: Infinity,
    },
  },
};

// Accordion variants
export const accordionVariants: Variants = {
  collapsed: {
    height: 0,
    opacity: 0,
    transition: {
      duration: 0.3,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  expanded: {
    height: 'auto',
    opacity: 1,
    transition: {
      duration: 0.3,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// Navigation scroll variants
export const navScrollVariants: Variants = {
  top: {
    backgroundColor: 'rgba(250, 250, 250, 0)',
    backdropFilter: 'blur(0px)',
    padding: '24px 0',
  },
  scrolled: {
    backgroundColor: 'rgba(250, 250, 250, 0.9)',
    backdropFilter: 'blur(12px)',
    padding: '16px 0',
    boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
  },
};

// Button arrow animation
export const arrowSlideVariants: Variants = {
  initial: { x: 0 },
  hover: {
    x: 4,
    transition: {
      duration: 0.2,
      ease: 'easeOut',
    },
  },
};

// Count up animation helper
export const countUpAnimation = {
  duration: 2,
  ease: [0.22, 1, 0.36, 1] as const,
};

// Viewport settings for whileInView
export const viewportSettings = {
  once: true,
  margin: '-100px',
};

// Phase connector animation
export const connectorVariants: Variants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: {
      duration: 0.8,
      delay: 0.4,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};
