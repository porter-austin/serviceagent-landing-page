'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { viewportSettings } from '@/lib/animations';

// Case study data with clean accent colors
const caseStudies = [
  {
    industry: 'Healthcare',
    accentColor: '#2954A3',
    badgeBg: '#2954A3',
    result: 'Shortlist in hours, not weeks.',
    context: 'Senior Living Operator · 12 locations',
    problem: 'Screening took two weeks. Top candidates gone.',
    solution:
      'AI agent screens applicants, runs video interviews, and ranks candidates automatically.',
  },
  {
    industry: 'Real Estate',
    accentColor: '#E8863A',
    badgeBg: '#E8863A',
    result: 'Ready-to-call lists in minutes.',
    context: 'Commercial Real Estate Firm',
    problem: 'Brokers spent weeks researching 200 properties across five databases.',
    solution:
      'AI agent auto-enriches property lists with verified contacts, mobile numbers, and emails.',
  },
  {
    industry: 'Nonprofit',
    accentColor: '#1E293B',
    badgeBg: '#1E293B',
    result: 'Fresh intelligence every morning.',
    context: 'Investigation Nonprofit',
    problem: 'Investigators spent hours daily scraping social media for intelligence.',
    solution:
      'AI agent pulls data daily, dedupes entries, flags priority leads, and organizes into searchable database.',
  },
  {
    industry: 'Financial Services',
    accentColor: '#D94545',
    badgeBg: '#D94545',
    result: 'Pilot converted to six-figure engagement.',
    context: 'Regional Lender',
    problem: 'Lead follow-up was manual and inconsistent. Deals stalled.',
    solution:
      'AI agent triggers emails by workflow stage, scores submissions, and routes qualified leads.',
  },
];

// Animation variants - slower, more relaxed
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

// Individual case study card
function CaseStudyCard({
  study,
  index,
}: {
  study: (typeof caseStudies)[0];
  index: number;
}) {
  const [isHovered, setIsHovered] = useState(false);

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
        border: `1px solid ${isHovered ? study.accentColor : '#E2E8F0'}`,
        transform: isHovered ? 'translateY(-8px)' : 'translateY(0)',
        boxShadow: isHovered
          ? '0 24px 48px rgba(0, 0, 0, 0.12)'
          : '0 2px 12px rgba(0, 0, 0, 0.04)',
        transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {/* Industry badge */}
      <motion.span
        className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-6"
        style={{ backgroundColor: study.badgeBg, color: '#FFFFFF' }}
        animate={{ scale: isHovered ? 1.05 : 1 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        {study.industry}
      </motion.span>

      {/* Result - Hero statement */}
      <div className="relative mb-3">
        <motion.h3
          className="text-[28px] font-bold leading-tight font-serif"
          style={{ color: '#1E293B' }}
        >
          {study.result}
        </motion.h3>
        {/* Highlight sweep animation on hover */}
        <motion.div
          className="absolute inset-0 -mx-2 px-2 rounded"
          style={{ backgroundColor: study.accentColor }}
          initial={{ scaleX: 0, opacity: 0.1 }}
          animate={{
            scaleX: isHovered ? 1 : 0,
            opacity: isHovered ? 0.08 : 0,
          }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      {/* Context */}
      <p className="text-sm mb-6" style={{ color: '#94A3B8' }}>
        {study.context}
      </p>

      {/* Divider */}
      <div className="h-px w-full mb-6" style={{ backgroundColor: '#E2E8F0' }} />

      {/* Problem */}
      <div className="mb-5">
        <p
          className="text-xs font-semibold uppercase mb-2"
          style={{ color: '#94A3B8', letterSpacing: '0.05em' }}
        >
          Problem
        </p>
        <p className="text-[15px] leading-relaxed" style={{ color: '#475569' }}>
          {study.problem}
        </p>
      </div>

      {/* Solution */}
      <div>
        <p
          className="text-xs font-semibold uppercase mb-2"
          style={{ color: '#94A3B8', letterSpacing: '0.05em' }}
        >
          Solution
        </p>
        <p className="text-[15px] leading-relaxed" style={{ color: '#475569' }}>
          {study.solution}
        </p>
      </div>
    </motion.div>
  );
}

export default function CaseStudies() {
  return (
    <section id="results" className="section-padding relative overflow-hidden">
      {/* Clean background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: '#FAFAFA',
        }}
      />

      <div className="container-content relative z-10">
        {/* Header - Left aligned */}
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
            AI agents we&apos;ve shipped.
          </h2>
          <p
            style={{
              fontSize: '18px',
              color: '#475569',
              marginTop: '12px',
            }}
          >
            Real systems. Real results.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {caseStudies.map((study, index) => (
            <CaseStudyCard key={index} study={study} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
