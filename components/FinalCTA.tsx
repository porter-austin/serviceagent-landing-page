'use client';

import { motion } from 'framer-motion';
import { InlineWidget } from 'react-calendly';
import { Check } from 'lucide-react';
import { viewportSettings } from '@/lib/animations';

const benefits = [
  'No pitch deck',
  'No pressure',
  'Just a real conversation',
];

export default function FinalCTA() {
  return (
    <section
      id="book-call"
      className="relative overflow-hidden"
      style={{
        padding: '80px 0 100px 0',
      }}
    >
      {/* Clean background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: '#FFFFFF',
        }}
      />

      <div className="container-content relative z-10">
        {/* Two-column layout */}
        <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-16">
          {/* Left column - Text content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportSettings}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:w-[45%] text-center lg:text-left"
          >
            <h2
              className="font-serif"
              style={{
                fontSize: 'clamp(40px, 6vw, 56px)',
                fontWeight: 800,
                color: '#1E293B',
                lineHeight: 1.1,
              }}
            >
              Let&apos;s talk.
            </h2>

            <p
              className="mt-4"
              style={{
                fontSize: '18px',
                color: '#475569',
                lineHeight: 1.6,
              }}
            >
              30 minutes. We&apos;ll dig into your biggest operational problem
              and show you exactly what AI agent we&apos;d build.
            </p>

            {/* Bullet points */}
            <ul className="mt-6 space-y-3">
              {benefits.map((benefit, index) => (
                <li
                  key={index}
                  className="flex items-center gap-3 justify-center lg:justify-start"
                >
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: '#FEF3E8' }}
                  >
                    <Check size={12} style={{ color: '#E8863A' }} />
                  </div>
                  <span style={{ fontSize: '16px', color: '#475569' }}>
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>

            {/* Fallback CTA link */}
            <a
              href="https://calendly.com/serviceagent/ai-audit"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-6 font-medium transition-all"
              style={{ color: '#E8863A', fontSize: '16px' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.textDecoration = 'underline';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.textDecoration = 'none';
              }}
            >
              Or book directly on Calendly &rarr;
            </a>
          </motion.div>

          {/* Right column - Calendly embed */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportSettings}
            transition={{
              duration: 0.7,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:w-[55%] w-full"
          >
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                backgroundColor: '#FFFFFF',
                boxShadow: '0 12px 40px rgba(0, 0, 0, 0.1)',
                border: '1px solid #E2E8F0',
                minHeight: '700px',
              }}
            >
              <InlineWidget
                url="https://calendly.com/serviceagent/ai-audit?hide_gdpr_banner=1"
                styles={{
                  height: '700px',
                  width: '100%',
                }}
                pageSettings={{
                  backgroundColor: 'ffffff',
                  hideEventTypeDetails: false,
                  hideLandingPageDetails: false,
                  primaryColor: 'e8863a',
                  textColor: '1e293b',
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Mobile padding adjustment via CSS */}
      <style jsx>{`
        @media (max-width: 1024px) {
          section {
            padding: 80px 0 !important;
          }
        }
      `}</style>
    </section>
  );
}
