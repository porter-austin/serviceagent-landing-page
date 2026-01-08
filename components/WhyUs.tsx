'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, Target, Plug, Wallet, LucideIcon } from 'lucide-react';
import { viewportSettings } from '@/lib/animations';

// Differentiator data - matching CaseStudies style
const differentiators = [
  {
    icon: Settings,
    badge: 'Service',
    title: 'Fully managed.',
    description:
      'We handle everything. Build, deploy, maintain, optimize. You get the outcomes. No technical overhead on your side.',
    accentColor: '#2954A3',
    badgeBg: '#2954A3',
  },
  {
    icon: Target,
    badge: 'Risk',
    title: 'Prove it first.',
    description:
      "Pilot before partnership. If the first agent doesn't deliver, walk away. No long-term contracts until we've earned them.",
    accentColor: '#E8863A',
    badgeBg: '#E8863A',
  },
  {
    icon: Plug,
    badge: 'Integration',
    title: 'No migrations.',
    description:
      'We plug into your stack. ADP, Workday, Salesforce, your janky industry software. All of it. No rip-and-replace.',
    accentColor: '#475569',
    badgeBg: '#475569',
  },
  {
    icon: Wallet,
    badge: 'Value',
    title: 'Cheaper than one hire.',
    description:
      'A full partnership costs less than one San Francisco software engineer. You get AI agents transforming your entire operation.',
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

// Individual card component - matching CaseStudies design
function DifferentiatorCard({
  item,
  index,
}: {
  item: {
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
  const Icon = item.icon;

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
        border: `1px solid ${isHovered ? item.accentColor : '#E2E8F0'}`,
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
        style={{ backgroundColor: item.badgeBg, color: '#FFFFFF' }}
        animate={{ scale: isHovered ? 1.05 : 1 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        {item.badge}
      </motion.span>

      {/* Title - Hero statement */}
      <div className="relative mb-3">
        <motion.h3
          className="text-[28px] font-bold leading-tight font-serif"
          style={{ color: '#1E293B' }}
        >
          {item.title}
        </motion.h3>
        {/* Highlight sweep animation on hover */}
        <motion.div
          className="absolute inset-0 -mx-2 px-2 rounded"
          style={{ backgroundColor: item.accentColor }}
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
              item.accentColor === '#2954A3'
                ? '#EFF6FF'
                : item.accentColor === '#E8863A'
                  ? '#FEF3E8'
                  : item.accentColor === '#D94545'
                    ? '#FEF2F2'
                    : '#F1F5F9',
          }}
          animate={{ scale: isHovered ? 1.1 : 1 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <Icon size={24} style={{ color: item.accentColor }} />
        </motion.div>
        <p className="text-[15px] leading-relaxed" style={{ color: '#475569' }}>
          {item.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function WhyUs() {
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
            How we&apos;re different.
          </h2>
          <p
            style={{
              fontSize: '18px',
              color: '#475569',
              marginTop: '12px',
            }}
          >
            We&apos;re not selling you a new tool. We build and implement
            solutions to solve your actual problems in weeks.
          </p>
        </motion.div>

        {/* Cards Grid - matching CaseStudies gap-8 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {differentiators.map((item, index) => (
            <DifferentiatorCard key={index} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
