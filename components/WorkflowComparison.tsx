'use client';

import { motion } from 'framer-motion';
import {
  User,
  Mail,
  FileText,
  Calendar,
  CheckCircle,
  Cpu,
} from 'lucide-react';

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const leftColumnVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const rightColumnVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      delay: 0.3,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// Manual process steps (simplified to 5)
const manualSteps = [
  { icon: User, label: 'Request' },
  { icon: Mail, label: 'Email' },
  { icon: FileText, label: 'Review' },
  { icon: Calendar, label: 'Schedule' },
  { icon: CheckCircle, label: 'Complete' },
];

// Simple step icon component
function StepIcon({ icon: Icon, index }: { icon: typeof User; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        delay: 0.1 + index * 0.08,
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="flex items-center justify-center"
      style={{
        width: '44px',
        height: '44px',
        backgroundColor: '#E2E8F0',
        borderRadius: '10px',
      }}
    >
      <Icon size={20} color="#64748B" />
    </motion.div>
  );
}

// Dashed connector
function DashedConnector() {
  return (
    <svg width="2" height="14" className="mx-auto">
      <line
        x1="1"
        y1="0"
        x2="1"
        y2="14"
        stroke="#CBD5E1"
        strokeWidth="2"
        strokeDasharray="4 4"
      />
    </svg>
  );
}

// Solid connector for ServiceAgent side - Brand Blue
function SolidConnector({ height = 24 }: { height?: number }) {
  return (
    <svg width="2" height={height} className="mx-auto">
      <motion.line
        x1="1"
        y1="0"
        x2="1"
        y2={height}
        stroke="#2954A3"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.5, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

// AI Agent block - Brand Blue
function AIAgentBlock() {
  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.4, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 rounded-xl"
        style={{
          background: '#2954A3',
          filter: 'blur(16px)',
          opacity: 0.2,
        }}
        animate={{
          opacity: [0.15, 0.25, 0.15],
          scale: [1, 1.02, 1],
        }}
        transition={{
          duration: 3,
          ease: 'easeInOut',
          repeat: Infinity,
        }}
      />

      {/* Main block - 140x70px with 12px radius */}
      <div
        className="relative flex items-center justify-center gap-2.5"
        style={{
          width: '140px',
          height: '70px',
          background: '#2954A3',
          borderRadius: '12px',
          boxShadow: '0 8px 24px rgba(41, 84, 163, 0.3)',
        }}
      >
        <Cpu size={24} color="#FFFFFF" />
        <span
          style={{
            color: '#FFFFFF',
            fontSize: '15px',
            fontWeight: 700,
          }}
        >
          AI Agent
        </span>
      </div>
    </motion.div>
  );
}

export default function WorkflowComparison() {
  return (
    <motion.div
      className="relative w-full h-full flex items-center justify-center"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div
        className="flex items-stretch"
        style={{
          width: '100%',
          maxWidth: '480px',
          gap: '48px',
        }}
      >
        {/* Left Column - Manual Process */}
        <motion.div
          className="flex-1 flex flex-col items-center"
          variants={leftColumnVariants}
        >
          {/* Header */}
          <div
            className="text-center mb-5"
            style={{
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '0.05em',
              color: '#94A3B8',
              textTransform: 'uppercase',
            }}
          >
            Manual Process
          </div>

          {/* Steps */}
          <div className="flex flex-col items-center gap-0">
            {manualSteps.map((step, index) => (
              <div key={index} className="flex flex-col items-center">
                <StepIcon icon={step.icon} index={index} />
                {index < manualSteps.length - 1 && <DashedConnector />}
              </div>
            ))}
          </div>

          {/* Footer */}
          <div
            className="text-center mt-5"
            style={{
              fontSize: '13px',
              color: '#94A3B8',
              fontWeight: 500,
            }}
          >
            Multiple Handoffs
          </div>
        </motion.div>

        {/* Divider */}
        <div
          className="w-px self-stretch"
          style={{
            background: 'linear-gradient(180deg, transparent 0%, #E2E8F0 20%, #E2E8F0 80%, transparent 100%)',
          }}
        />

        {/* Right Column - ServiceAgent */}
        <motion.div
          className="flex-1 flex flex-col items-center"
          variants={rightColumnVariants}
        >
          {/* Header */}
          <div
            className="text-center mb-5"
            style={{
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '0.05em',
              color: '#2954A3',
              textTransform: 'uppercase',
            }}
          >
            ServiceAgent
          </div>

          {/* Simple 3-element flow */}
          <div className="flex flex-col items-center justify-center gap-0">
            {/* Input - Brand Blue person icon */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="flex items-center justify-center"
              style={{
                width: '48px',
                height: '48px',
                backgroundColor: '#2954A3',
                borderRadius: '12px',
                boxShadow: '0 4px 12px rgba(41, 84, 163, 0.3)',
              }}
            >
              <User size={22} color="#FFFFFF" />
            </motion.div>

            <SolidConnector height={28} />

            {/* AI Agent - Brand Blue */}
            <AIAgentBlock />

            <SolidConnector height={28} />

            {/* Output - Brand Blue */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              className="flex items-center justify-center"
              style={{
                width: '48px',
                height: '48px',
                backgroundColor: '#2954A3',
                borderRadius: '12px',
                boxShadow: '0 4px 12px rgba(41, 84, 163, 0.3)',
              }}
            >
              <CheckCircle size={22} color="#FFFFFF" />
            </motion.div>
          </div>

          {/* Footer */}
          <div
            className="text-center mt-5"
            style={{
              fontSize: '13px',
              color: '#2954A3',
              fontWeight: 600,
            }}
          >
            Autonomous
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
