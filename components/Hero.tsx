'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import WorkflowComparison from './WorkflowComparison';

// Word animation variants for staggered headline
const wordVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.4 + i * 0.12,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

// Subheadline animation
const subheadlineVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      delay: 1.0,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// CTA animation
const ctaVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      delay: 1.2,
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// Illustration animation
const illustrationVariants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      delay: 0.5,
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// Hero CTA Button
function HeroCTAButton() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.a
      href="https://calendly.com/serviceagent/ai-audit"
      target="_blank"
      rel="noopener noreferrer"
      className="relative inline-flex items-center justify-center rounded-2xl overflow-hidden"
      style={{
        padding: '18px 36px',
        fontSize: '18px',
        fontWeight: 700,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      animate={{
        scale: isHovered ? 1.02 : 1,
        boxShadow: isHovered
          ? '0 12px 40px rgba(232, 134, 58, 0.4)'
          : '0 8px 30px rgba(232, 134, 58, 0.25)',
      }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Background base - orange */}
      <motion.div
        className="absolute inset-0"
        animate={{
          backgroundColor: isHovered ? '#D97A32' : '#E8863A',
        }}
        transition={{ duration: 0.4 }}
      />

      {/* Glow overlay */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.18) 0%, transparent 60%)',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      />

      {/* Content */}
      <span className="relative z-10 flex items-center" style={{ color: '#FFFFFF' }}>
        Book a Call
        <motion.span
          className="ml-2 inline-flex"
          animate={{
            x: isHovered ? 4 : [0, 4, 0],
          }}
          transition={
            isHovered
              ? { duration: 0.3, ease: [0.22, 1, 0.36, 1] }
              : { duration: 2, ease: 'easeInOut', repeat: Infinity }
          }
        >
          <ArrowRight size={20} />
        </motion.span>
      </span>
    </motion.a>
  );
}

// Headline words for staggered animation
const headlineWords = ['Revolutionize', 'your', 'business', 'with'];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Clean background */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        style={{
          backgroundColor: '#FAFAFA',
        }}
      />

      {/* Triangle pattern texture */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="triangles" width="60" height="52" patternUnits="userSpaceOnUse">
              {/* Upward pointing triangle */}
              <path
                d="M30 0 L60 52 L0 52 Z"
                fill="none"
                stroke="rgba(41, 84, 163, 0.04)"
                strokeWidth="1"
              />
              {/* Downward pointing triangle (offset) */}
              <path
                d="M30 52 L60 0 L0 0 Z"
                fill="none"
                stroke="rgba(41, 84, 163, 0.04)"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#triangles)" />
        </svg>

        {/* Fade overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to bottom, transparent 0%, transparent 60%, #FAFAFA 100%)'
          }}
        />
      </div>

      {/* Large accent triangle - blue */}
      <div
        className="absolute -right-20 top-20 w-96 h-96 pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, rgba(41, 84, 163, 0.03) 0%, transparent 60%)',
          clipPath: 'polygon(100% 0, 0% 100%, 100% 100%)'
        }}
      />

      {/* Large accent triangle - orange */}
      <div
        className="absolute -left-20 bottom-40 w-80 h-80 pointer-events-none"
        style={{
          background: 'linear-gradient(315deg, rgba(232, 134, 58, 0.03) 0%, transparent 60%)',
          clipPath: 'polygon(0 0, 0% 100%, 100% 100%)'
        }}
      />

      <div className="container-content relative z-10 py-16 lg:py-0">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-8">
          {/* Left Side - Text Content */}
          <div className="w-full lg:w-1/2 text-center lg:text-left relative z-20">
            {/* Headline with staggered word animation - serif font */}
            <h1 className="mb-6 font-serif">
              {headlineWords.map((word, index) => (
                <motion.span
                  key={word}
                  custom={index}
                  initial="hidden"
                  animate="visible"
                  variants={wordVariants}
                  className="inline-block mr-[0.3em]"
                  style={{
                    fontSize: 'clamp(40px, 8vw, 76px)',
                    fontWeight: 800,
                    lineHeight: 1.05,
                    letterSpacing: '-0.02em',
                    color: '#1E293B',
                  }}
                >
                  {word}
                </motion.span>
              ))}
              {/* "AI." - solid black */}
              <motion.span
                custom={4}
                initial="hidden"
                animate="visible"
                variants={wordVariants}
                className="inline-block"
                style={{
                  fontSize: 'clamp(40px, 8vw, 76px)',
                  fontWeight: 800,
                  lineHeight: 1.05,
                  letterSpacing: '-0.02em',
                  color: '#1E293B',
                }}
              >
                AI.
              </motion.span>
            </h1>

            {/* Subheadline */}
            <motion.p
              initial="hidden"
              animate="visible"
              variants={subheadlineVariants}
              className="mx-auto lg:mx-0"
              style={{
                fontSize: '20px',
                color: '#475569',
                maxWidth: '500px',
                lineHeight: 1.6,
              }}
            >
              Custom AI implementations that automate entire departments of your
              business. No generalized software tools that do half the job. No
              18-month timelines.
            </motion.p>

            {/* CTA Button */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={ctaVariants}
              className="mt-10"
            >
              <HeroCTAButton />
            </motion.div>

          </div>

          {/* Right Side - Workflow Comparison Illustration */}
          <div className="w-full lg:w-1/2 flex items-center justify-center lg:justify-end relative">
            {/* Mobile: Show simplified version with label */}
            <motion.div
              className="lg:hidden flex flex-col items-center gap-4 py-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div
                className="text-center px-5 py-3 rounded-2xl"
                style={{
                  backgroundColor: '#FFFFFF',
                  color: '#2954A3',
                  fontSize: '14px',
                  fontWeight: 600,
                  border: '1px solid #E2E8F0',
                }}
              >
                Replaces 5+ manual steps with one AI agent
              </div>
            </motion.div>

            {/* Desktop: Full Workflow Comparison illustration */}
            <motion.div
              className="hidden lg:block relative"
              initial="hidden"
              animate="visible"
              variants={illustrationVariants}
              style={{
                width: '500px',
                height: '400px',
              }}
            >
              <WorkflowComparison />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Gradient accent at bottom */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32"
        style={{
          background: 'linear-gradient(to top, #FFFFFF, transparent)',
        }}
      />
    </section>
  );
}
