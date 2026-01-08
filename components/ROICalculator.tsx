'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Building2, Users, UserPlus, Clock, User, TrendingUp, ArrowRight } from 'lucide-react';
import { viewportSettings } from '@/lib/animations';

// Calculation constants
const HOURS_SAVED_PER_HIRE = 15;
const PERCENT_EMPLOYEES_IMPACTED = 0.15;
const HOURS_SAVED_PER_IMPACTED_EMPLOYEE_PER_WEEK = 10;
const HOURLY_VALUE = 30;
const PARTNERSHIP_COST = 150000;

// Animated counter component
function AnimatedCounter({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const duration = 1000;
    const startTime = Date.now();
    const startValue = displayValue;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const current = startValue + (value - startValue) * easeProgress;

      setDisplayValue(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [value]);

  const formatted = decimals > 0
    ? displayValue.toFixed(decimals)
    : Math.round(displayValue).toLocaleString();

  return (
    <span>
      {prefix}{formatted}{suffix}
    </span>
  );
}

// Number input component (no slider)
function NumberInput({
  label,
  value,
  onChange,
  icon: Icon,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  icon: typeof Building2;
}) {
  return (
    <div>
      <label className="flex items-center gap-3 mb-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: '#FEF3E8' }}
        >
          <Icon size={20} color="#E8863A" />
        </div>
        <span
          className="font-medium"
          style={{ fontSize: '15px', color: '#475569' }}
        >
          {label}
        </span>
      </label>
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(Number(e.target.value) || 0)}
        className="w-full px-4 py-3 rounded-lg font-medium focus:outline-none focus:ring-2 focus:ring-[#2954A3] focus:border-transparent transition-all"
        style={{
          border: '1px solid #E2E8F0',
          fontSize: '18px',
          color: '#1E293B',
        }}
      />
    </div>
  );
}

// Result metric card
function ResultMetric({
  icon: Icon,
  label,
  value,
  suffix = '',
}: {
  icon: typeof Clock;
  label: string;
  value: number;
  suffix?: string;
}) {
  return (
    <div
      className="rounded-xl p-4"
      style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
    >
      <div className="flex items-center gap-2 mb-2">
        <Icon size={16} style={{ color: 'rgba(255, 255, 255, 0.6)' }} />
        <span style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.6)' }}>{label}</span>
      </div>
      <div style={{ fontSize: '24px', fontWeight: 700, color: '#FFFFFF' }}>
        <AnimatedCounter value={value} suffix={suffix} decimals={suffix === 'x' ? 1 : 0} />
      </div>
    </div>
  );
}

export default function ROICalculator() {
  const [locations, setLocations] = useState(10);
  const [employees, setEmployees] = useState(1000);
  const [hiresPerMonth, setHiresPerMonth] = useState(30);

  // Calculate results
  const annualHires = hiresPerMonth * 12;
  const hiringSavingsHours = annualHires * HOURS_SAVED_PER_HIRE;
  const impactedEmployees = Math.floor(employees * PERCENT_EMPLOYEES_IMPACTED);
  const opsSavingsHours = impactedEmployees * HOURS_SAVED_PER_IMPACTED_EMPLOYEE_PER_WEEK * 52;
  const totalHoursSaved = hiringSavingsHours + opsSavingsHours;
  const annualSavings = totalHoursSaved * HOURLY_VALUE;
  const fteEquivalent = Math.round(totalHoursSaved / 2080);
  const roi = annualSavings / PARTNERSHIP_COST;

  return (
    <section id="roi" className="py-20 relative overflow-hidden">
      {/* Clean background */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: '#FAFAFA' }}
      />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportSettings}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12"
        >
          <h2
            className="font-serif mb-3"
            style={{
              fontSize: 'clamp(32px, 5vw, 40px)',
              fontWeight: 700,
              color: '#1E293B',
              lineHeight: 1.1,
            }}
          >
            What could AI save your business?
          </h2>
          <p style={{ fontSize: '16px', color: '#64748B' }}>
            Plug in your numbers. See the impact.
          </p>
        </motion.div>

        {/* Two-column layout */}
        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Left Column - Inputs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportSettings}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="rounded-2xl p-8"
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              }}
            >
              <div className="space-y-6">
                <NumberInput
                  label="How many locations do you operate?"
                  value={locations}
                  onChange={setLocations}
                  icon={Building2}
                />
                <NumberInput
                  label="Total employees across all locations"
                  value={employees}
                  onChange={setEmployees}
                  icon={Users}
                />
                <NumberInput
                  label="Hires per month"
                  value={hiresPerMonth}
                  onChange={setHiresPerMonth}
                  icon={UserPlus}
                />
              </div>
            </div>
          </motion.div>

          {/* Right Column - Results */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportSettings}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="rounded-2xl p-8"
              style={{
                background: '#2954A3',
                boxShadow: '0 12px 40px rgba(41, 84, 163, 0.3)',
              }}
            >
              {/* Primary metric */}
              <div className="mb-8">
                <p style={{ fontSize: '14px', color: 'rgba(255, 255, 255, 0.7)', marginBottom: '4px' }}>
                  Potential annual savings
                </p>
                <div
                  className="font-bold tracking-tight"
                  style={{
                    fontSize: 'clamp(40px, 6vw, 48px)',
                    color: '#FFFFFF',
                    lineHeight: 1,
                  }}
                >
                  <AnimatedCounter value={annualSavings} prefix="$" />
                </div>
              </div>

              {/* Secondary metrics - Horizontal Row */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                <ResultMetric
                  icon={Clock}
                  label="Hours saved"
                  value={Math.round(totalHoursSaved)}
                />
                <ResultMetric
                  icon={User}
                  label="FTE equivalent"
                  value={fteEquivalent}
                />
                <ResultMetric
                  icon={TrendingUp}
                  label="ROI multiple"
                  value={roi}
                  suffix="x"
                />
              </div>

              {/* CTA Button */}
              <a
                href="https://calendly.com/serviceagent/ai-audit"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-4 rounded-xl font-semibold transition-colors"
                style={{
                  backgroundColor: '#E8863A',
                  color: '#FFFFFF',
                  fontSize: '16px',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#D97A32';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#E8863A';
                }}
              >
                See how we&apos;d get you there
                <ArrowRight size={16} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Disclaimer */}
        <p
          className="text-center mt-6 italic"
          style={{ fontSize: '14px', color: '#94A3B8' }}
        >
          Estimates based on average time savings across ServiceAgent implementations.
        </p>
      </div>
    </section>
  );
}
