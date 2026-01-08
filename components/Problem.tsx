'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Package, RefreshCw, MapPin, LucideIcon } from 'lucide-react';
import { viewportSettings } from '@/lib/animations';

// Clean color palette for problem cards - matching CaseStudies style
const problems = [
  {
    icon: Clock,
    badge: 'Time',
    title: 'Dozens of hours lost weekly.',
    description:
      'Your team runs on manual workflows. Data entry, follow-ups, scheduling, reporting. Work that should take minutes takes hours.',
    accentColor: '#2954A3',
    badgeBg: '#2954A3',
  },
  {
    icon: Package,
    badge: 'Tools',
    title: 'Software that added bloat.',
    description:
      "You bought tools to fix the problem. Now you're paying for software nobody uses, that only does half the job.",
    accentColor: '#E8863A',
    badgeBg: '#E8863A',
  },
  {
    icon: RefreshCw,
    badge: 'Process',
    title: "Processes that don't stick.",
    description:
      "You've built the processes. But people make mistakes, have preferences, and do things their own way. Consistency is impossible.",
    accentColor: '#475569',
    badgeBg: '#475569',
  },
  {
    icon: MapPin,
    badge: 'Scale',
    title: 'Multi-location chaos.',
    description:
      "Every location runs differently. What works at one site doesn't transfer. Standards depend on individual people following instructions perfectly.",
    accentColor: '#D94545',
    badgeBg: '#D94545',
  },
];

// Animation variants - matching CaseStudies
const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.2 + i * 0.15,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

// Problem card component - matching CaseStudies design
function ProblemCard({
  problem,
  index,
}: {
  problem: {
    icon: LucideIcon;
    badge: string;
    title: string;
    description: string;
    accentColor: string;
    badgeBg: string;
  };
  index: number;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = problem.icon;

  return (
    <motion.div
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={viewportSettings}
      variants={cardVariants}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative overflow-hidden rounded-2xl p-10"
      style={{
        backgroundColor: '#FFFFFF',
        border: `1px solid ${isHovered ? problem.accentColor : '#E2E8F0'}`,
        transform: isHovered ? 'translateY(-8px)' : 'translateY(0)',
        boxShadow: isHovered
          ? '0 24px 48px rgba(0, 0, 0, 0.12)'
          : '0 2px 12px rgba(0, 0, 0, 0.04)',
        transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {/* Badge */}
      <motion.span
        className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-6"
        style={{ backgroundColor: problem.badgeBg, color: '#FFFFFF' }}
        animate={{ scale: isHovered ? 1.05 : 1 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        {problem.badge}
      </motion.span>

      {/* Title - Hero statement */}
      <div className="relative mb-3">
        <motion.h3
          className="text-[28px] font-bold leading-tight font-serif"
          style={{ color: '#1E293B' }}
        >
          {problem.title}
        </motion.h3>
        {/* Highlight sweep animation on hover */}
        <motion.div
          className="absolute inset-0 -mx-2 px-2 rounded"
          style={{ backgroundColor: problem.accentColor }}
          initial={{ scaleX: 0, opacity: 0.1 }}
          animate={{
            scaleX: isHovered ? 1 : 0,
            opacity: isHovered ? 0.08 : 0,
          }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      {/* Divider */}
      <div className="h-px w-full mb-6" style={{ backgroundColor: '#E2E8F0' }} />

      {/* Icon + Description */}
      <div className="flex items-start gap-4">
        <motion.div
          className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{
            backgroundColor:
              problem.accentColor === '#2954A3'
                ? '#EFF6FF'
                : problem.accentColor === '#E8863A'
                  ? '#FEF3E8'
                  : problem.accentColor === '#D94545'
                    ? '#FEF2F2'
                    : '#F1F5F9',
          }}
          animate={{ scale: isHovered ? 1.1 : 1 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <Icon size={24} style={{ color: problem.accentColor }} />
        </motion.div>
        <p className="text-[15px] leading-relaxed" style={{ color: '#475569' }}>
          {problem.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function Problem() {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Clean background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: '#FFFFFF',
        }}
      />

      <div className="container-content relative z-10">
        {/* Header - Left aligned like CaseStudies */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportSettings}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12"
        >
          <h2
            className="font-serif"
            style={{
              fontSize: 'clamp(32px, 5vw, 48px)',
              fontWeight: 800,
              color: '#1E293B',
              lineHeight: 1.1,
            }}
          >
            You don&apos;t need another tool. You need outcomes.
          </h2>
          <p
            style={{
              fontSize: '18px',
              color: '#475569',
              marginTop: '12px',
            }}
          >
            Software promised to fix your operations. It just added more logins
            and more problems.
          </p>
        </motion.div>

        {/* Cards Grid - matching CaseStudies gap-8 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {problems.map((problem, index) => (
            <ProblemCard key={index} problem={problem} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
