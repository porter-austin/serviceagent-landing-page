'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, Building2, Check } from 'lucide-react';
import { viewportSettings } from '@/lib/animations';

// Phase card component with clean styling
function PhaseCard({
  phase,
  title,
  subtitle,
  description,
  tagline,
  bullets,
  Icon,
  isPrimary,
  index,
}: {
  phase: string;
  title: string;
  subtitle: string;
  description: string;
  tagline: string;
  bullets: string[];
  Icon: typeof Zap;
  isPrimary: boolean;
  index: number;
}) {
  const [isHovered, setIsHovered] = useState(false);

  // Blue for pilot, orange for partnership
  const accentColor = isPrimary ? '#2954A3' : '#E8863A';
  const iconBg = isPrimary ? '#EFF6FF' : '#FEF3E8';
  // Partnership card (orange) has default orange border at 30% opacity
  const defaultBorder = isPrimary ? '#E2E8F0' : 'rgba(232, 134, 58, 0.3)';

  return (
    <motion.div
      initial={{ opacity: 0, x: isPrimary ? -40 : 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={viewportSettings}
      transition={{ duration: 0.7, delay: index * 0.2, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative rounded-2xl p-8 transition-all duration-400"
      style={{
        backgroundColor: '#FFFFFF',
        border: `2px solid ${isHovered ? accentColor : defaultBorder}`,
        transform: isHovered ? 'translateY(-6px)' : 'translateY(0)',
        boxShadow: isHovered
          ? '0 20px 48px rgba(0, 0, 0, 0.12)'
          : '0 4px 12px rgba(0, 0, 0, 0.04)',
        transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {/* Phase badge */}
      <div
        className="absolute top-0 right-0 px-4 py-2 text-sm font-semibold rounded-bl-xl rounded-tr-2xl"
        style={{ backgroundColor: accentColor, color: '#FFFFFF' }}
      >
        {phase}
      </div>

      {/* Icon */}
      <motion.div
        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
        style={{ backgroundColor: iconBg }}
        animate={{ scale: isHovered ? 1.05 : 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <Icon size={32} style={{ color: accentColor }} />
      </motion.div>

      {/* Title & Subtitle */}
      <h3
        className="text-3xl font-bold mb-1 font-serif"
        style={{ color: '#1E293B', fontWeight: 700 }}
      >
        {title}
      </h3>
      <p className="text-base font-medium mb-4" style={{ color: '#94A3B8' }}>
        {subtitle}
      </p>

      {/* Description */}
      <p className="text-base mb-4 leading-relaxed" style={{ color: '#475569' }}>
        {description}
      </p>

      {/* Bullet points */}
      <ul className="space-y-3 mb-6">
        {bullets.map((bullet, i) => (
          <li key={i} className="flex items-start gap-3">
            <div
              className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
              style={{ backgroundColor: iconBg }}
            >
              <Check size={12} style={{ color: accentColor }} />
            </div>
            <span className="text-sm" style={{ color: '#475569' }}>
              {bullet}
            </span>
          </li>
        ))}
      </ul>

      {/* Tagline */}
      <p
        className="text-base font-semibold"
        style={{ color: accentColor }}
      >
        {tagline}
      </p>
    </motion.div>
  );
}

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-padding relative overflow-hidden">
      {/* Clean background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: '#FAFAFA',
        }}
      />

      <div className="container-content relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportSettings}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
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
            Start small. Prove value. Scale.
          </h2>
          <p
            style={{
              fontSize: '18px',
              color: '#475569',
              marginTop: '12px',
            }}
          >
            A two-phase approach that eliminates risk.
          </p>
        </motion.div>

        {/* Cards with connector - using flexbox for proper spacing */}
        <div className="relative">
          {/* Desktop layout with connector in the middle */}
          <div className="hidden lg:flex items-stretch gap-0">
            {/* Left card */}
            <div className="flex-1 pr-6">
              <PhaseCard
                phase="Phase 1"
                title="Pilot"
                subtitle="2 to 6 weeks"
                description="One AI agent system. Full integration. Real results."
                tagline="You see it working before you commit to anything else."
                bullets={[
                  'One high-impact workflow',
                  'Full integration with your systems',
                  'Documentation and training included',
                ]}
                Icon={Zap}
                isPrimary={true}
                index={0}
              />
            </div>

            {/* Connector - centered in its own column */}
            <div className="flex items-center justify-center px-6">
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={viewportSettings}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="relative"
              >
                {/* Animated dashed line - left */}
                <svg
                  className="absolute top-1/2 -left-12 -translate-y-1/2"
                  width="48"
                  height="4"
                  viewBox="0 0 48 4"
                >
                  <motion.line
                    x1="0"
                    y1="2"
                    x2="48"
                    y2="2"
                    stroke="#E8863A"
                    strokeWidth="2"
                    strokeDasharray="8 4"
                    initial={{ strokeDashoffset: 0 }}
                    animate={{ strokeDashoffset: -24 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                  />
                </svg>

                {/* Arrow container */}
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{
                    backgroundColor: '#FFFFFF',
                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.1)',
                  }}
                >
                  <motion.svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    initial={{ x: -3 }}
                    animate={{ x: 3 }}
                    transition={{
                      duration: 1.2,
                      repeat: Infinity,
                      repeatType: 'reverse',
                      ease: 'easeInOut',
                    }}
                  >
                    <path
                      d="M5 12h14M12 5l7 7-7 7"
                      stroke="#E8863A"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </motion.svg>
                </div>

                {/* Animated dashed line - right */}
                <svg
                  className="absolute top-1/2 -right-12 -translate-y-1/2"
                  width="48"
                  height="4"
                  viewBox="0 0 48 4"
                >
                  <motion.line
                    x1="0"
                    y1="2"
                    x2="48"
                    y2="2"
                    stroke="#E8863A"
                    strokeWidth="2"
                    strokeDasharray="8 4"
                    initial={{ strokeDashoffset: 0 }}
                    animate={{ strokeDashoffset: -24 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                  />
                </svg>
              </motion.div>
            </div>

            {/* Right card */}
            <div className="flex-1 pl-6">
              <PhaseCard
                phase="Phase 2"
                title="Partnership"
                subtitle="Ongoing"
                description="Your embedded AI implementation team."
                tagline="We become infrastructure, not a vendor."
                bullets={[
                  'New AI agents every month',
                  'Ongoing optimization and support',
                  'Quarterly roadmap sessions',
                ]}
                Icon={Building2}
                isPrimary={false}
                index={1}
              />
            </div>
          </div>

          {/* Mobile layout with vertical connector */}
          <div className="lg:hidden">
            <PhaseCard
              phase="Phase 1"
              title="Pilot"
              subtitle="2 to 6 weeks"
              description="One AI agent system. Full integration. Real results."
              tagline="You see it working before you commit to anything else."
              bullets={[
                'One high-impact workflow',
                'Full integration with your systems',
                'Documentation and training included',
              ]}
              Icon={Zap}
              isPrimary={true}
              index={0}
            />

            {/* Vertical connector - mobile */}
            <div className="flex justify-center my-6">
              <motion.div
                initial={{ opacity: 0, scaleY: 0 }}
                whileInView={{ opacity: 1, scaleY: 1 }}
                viewport={viewportSettings}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex flex-col items-center"
              >
                <svg width="4" height="40" viewBox="0 0 4 40">
                  <motion.line
                    x1="2"
                    y1="0"
                    x2="2"
                    y2="40"
                    stroke="#E8863A"
                    strokeWidth="2"
                    strokeDasharray="6 4"
                    initial={{ strokeDashoffset: 0 }}
                    animate={{ strokeDashoffset: -20 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                  />
                </svg>
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={viewportSettings}
                  transition={{ duration: 0.4, delay: 0.5 }}
                  className="w-10 h-10 rounded-full flex items-center justify-center my-2"
                  style={{
                    backgroundColor: '#FFFFFF',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 5v14M5 12l7 7 7-7"
                      stroke="#E8863A"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.div>
                <svg width="4" height="40" viewBox="0 0 4 40">
                  <motion.line
                    x1="2"
                    y1="0"
                    x2="2"
                    y2="40"
                    stroke="#E8863A"
                    strokeWidth="2"
                    strokeDasharray="6 4"
                    initial={{ strokeDashoffset: 0 }}
                    animate={{ strokeDashoffset: -20 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                  />
                </svg>
              </motion.div>
            </div>

            <PhaseCard
              phase="Phase 2"
              title="Partnership"
              subtitle="Ongoing"
              description="Your embedded AI implementation team."
              tagline="We become infrastructure, not a vendor."
              bullets={[
                'New AI agents every month',
                'Ongoing optimization and support',
                'Quarterly roadmap sessions',
              ]}
              Icon={Building2}
              isPrimary={false}
              index={1}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
