'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { viewportSettings } from '@/lib/animations';

const faqs = [
  {
    question: "What's included in a pilot?",
    answer:
      'One fully functional AI agent system. Built, deployed, and integrated with your existing tools. Documentation and training included. Most pilots ship in 4 to 6 weeks.',
  },
  {
    question: 'When do we see results?',
    answer:
      'Pilots go live in weeks, not months. Measurable impact within 30 days of launch.',
  },
  {
    question: "We've tried automation before. It failed.",
    answer:
      "Most of our clients say that. Off-the-shelf tools don't fit complex operations. We build custom AI agents for your workflows, your integrations, your edge cases. That's the difference.",
  },
  {
    question: 'Do you replace our existing software?',
    answer:
      'No. We integrate with what you have. Our AI agents connect your tools and fill the gaps between them.',
  },
  {
    question: 'What happens after the pilot?',
    answer:
      "If it works, we propose an ongoing partnership. New AI agents monthly, maintenance, strategic planning. If it doesn't work, you're out the pilot fee and nothing more.",
  },
];

// Individual FAQ item component
function FAQItem({
  question,
  answer,
  isOpen,
  onClick,
  isLast,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
  isLast: boolean;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      style={{
        borderBottom: isLast ? 'none' : '1px solid #E2E8F0',
      }}
    >
      <button
        onClick={onClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="w-full py-6 px-6 flex items-center justify-between text-left rounded-xl"
        style={{
          backgroundColor: isOpen ? 'rgba(232, 134, 58, 0.06)' : (isHovered ? '#F8FAFC' : 'transparent'),
          transition: 'all 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        aria-expanded={isOpen}
      >
        <span
          className="text-lg pr-4"
          style={{
            fontWeight: 600,
            color: isOpen ? '#E8863A' : '#1E293B',
            fontSize: '18px',
          }}
        >
          {question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex-shrink-0"
          style={{ color: isOpen ? '#E8863A' : '#94A3B8' }}
        >
          <ChevronDown size={20} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div
              className="px-6 pb-6"
              style={{
                color: '#475569',
                fontSize: '16px',
                lineHeight: 1.7,
              }}
            >
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative overflow-hidden"
      style={{ padding: '80px 0 60px 0' }}
    >
      {/* Clean background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: '#FAFAFA',
        }}
      />

      <div className="container-content relative z-10">
        {/* Two-column layout */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Left column - Header (sticky on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportSettings}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:w-[35%] lg:sticky lg:top-[100px] lg:self-start"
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
              Questions
            </h2>
            <p
              className="mt-4"
              style={{
                fontSize: '16px',
                color: '#475569',
                lineHeight: 1.6,
                maxWidth: '300px',
              }}
            >
              Everything you need to know about working with us. Can&apos;t find
              what you&apos;re looking for? Book a call.
            </p>
            <a
              href="https://calendly.com/serviceagent/ai-audit"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 font-medium transition-all"
              style={{ color: '#E8863A', fontSize: '16px' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.textDecoration = 'underline';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.textDecoration = 'none';
              }}
            >
              Book a call &rarr;
            </a>
          </motion.div>

          {/* Right column - Accordion */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportSettings}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:w-[65%]"
          >
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                padding: '8px',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.06)',
              }}
            >
              {faqs.map((faq, index) => (
                <FAQItem
                  key={index}
                  question={faq.question}
                  answer={faq.answer}
                  isOpen={openIndex === index}
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  isLast={index === faqs.length - 1}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
