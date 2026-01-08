'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  Heart,
  Home,
  Users,
  DollarSign,
  Briefcase,
  MapPin,
  LucideIcon,
} from 'lucide-react';
import { viewportSettings } from '@/lib/animations';

// Industry data with clean color palette
const industries = [
  {
    name: 'Senior Living',
    icon: Heart,
    iconColor: '#FFFFFF',
    highlighted: true,
  },
  {
    name: 'Skilled Nursing',
    icon: Building2,
    iconColor: '#2954A3',
    highlighted: false,
  },
  {
    name: 'Home Healthcare',
    icon: Home,
    iconColor: '#475569',
    highlighted: false,
  },
  {
    name: 'Property Management',
    icon: MapPin,
    iconColor: '#D94545',
    highlighted: false,
  },
  {
    name: 'Staffing & Recruiting',
    icon: Users,
    iconColor: '#2954A3',
    highlighted: false,
  },
  {
    name: 'Financial Services',
    icon: DollarSign,
    iconColor: '#E8863A',
    highlighted: false,
  },
  {
    name: 'Multi-location Service',
    icon: Briefcase,
    iconColor: '#475569',
    highlighted: false,
  },
];

// Organize pills into rows for desktop
const rows = [
  [industries[0], industries[1], industries[2]], // Row 1: 3 pills
  [industries[3], industries[4]], // Row 2: 2 pills
  [industries[5], industries[6]], // Row 3: 2 pills
];

// Pill animation variants with bounce effect
const pillVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      delay: 0.3 + i * 0.05,
      duration: 0.6,
      ease: [0.34, 1.56, 0.64, 1], // Bounce easing
    },
  }),
};

// Individual pill component with warm styling
function IndustryPill({
  industry,
  index,
}: {
  industry: {
    name: string;
    icon: LucideIcon;
    iconColor: string;
    highlighted: boolean;
  };
  index: number;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = industry.icon;

  if (industry.highlighted) {
    // Primary (highlighted) pill - orange
    return (
      <motion.div
        custom={index}
        initial="hidden"
        whileInView="visible"
        viewport={viewportSettings}
        variants={pillVariants}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="flex items-center gap-3 px-6 py-4 rounded-2xl cursor-default"
        style={{
          backgroundColor: isHovered ? '#D97A32' : '#E8863A',
          transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
          boxShadow: isHovered
            ? '0 8px 24px rgba(232, 134, 58, 0.4)'
            : '0 4px 16px rgba(232, 134, 58, 0.25)',
          transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <Icon size={20} style={{ color: industry.iconColor }} />
        <span className="font-semibold whitespace-nowrap" style={{ color: '#FFFFFF' }}>
          {industry.name}
        </span>
      </motion.div>
    );
  }

  // Regular pill - clean styling
  return (
    <motion.div
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={viewportSettings}
      variants={pillVariants}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="flex items-center gap-3 px-5 py-3 rounded-2xl cursor-default"
      style={{
        backgroundColor: isHovered ? '#F8FAFC' : '#FFFFFF',
        border: `1px solid ${isHovered ? industry.iconColor : '#E2E8F0'}`,
        transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
        boxShadow: isHovered
          ? '0 6px 16px rgba(0, 0, 0, 0.08)'
          : '0 2px 6px rgba(0, 0, 0, 0.04)',
        transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      <motion.div
        animate={{ scale: isHovered ? 1.1 : 1 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <Icon size={20} style={{ color: industry.iconColor }} />
      </motion.div>
      <span
        className="font-medium whitespace-nowrap"
        style={{ color: '#1E293B' }}
      >
        {industry.name}
      </span>
    </motion.div>
  );
}

export default function Industries() {
  // Flatten for mobile and assign global index
  let globalIndex = 0;

  return (
    <section
      id="industries"
      className="section-padding relative overflow-hidden"
    >
      {/* Clean background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: '#FFFFFF',
        }}
      />

      <div className="container-content relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportSettings}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12"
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
            Built for complex and multi-location operators.
          </h2>
          <p
            className="mx-auto"
            style={{
              fontSize: '18px',
              color: '#475569',
              marginTop: '12px',
              maxWidth: '600px',
            }}
          >
            We deploy AI agents for businesses that run on people doing
            repetitive work at scale.
          </p>
        </motion.div>

        {/* Desktop: 3-row centered layout */}
        <div className="hidden md:flex flex-col items-center gap-4">
          {rows.map((row, rowIndex) => (
            <div key={rowIndex} className="flex justify-center gap-4">
              {row.map((industry) => {
                const idx = globalIndex++;
                return (
                  <IndustryPill key={industry.name} industry={industry} index={idx} />
                );
              })}
            </div>
          ))}
        </div>

        {/* Mobile: Wrap layout */}
        <div className="md:hidden flex flex-wrap justify-center gap-3">
          {industries.map((industry, index) => (
            <IndustryPill key={industry.name} industry={industry} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
