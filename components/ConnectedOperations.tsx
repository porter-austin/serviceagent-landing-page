'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

// Department node configuration with SVG path icons
const departments = [
  {
    id: 'hiring',
    label: 'Hiring',
    angle: -90,
    // Users icon path
    iconPath: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
  },
  {
    id: 'ops',
    label: 'Ops',
    angle: -18,
    // Settings/cog icon path
    iconPath: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z',
  },
  {
    id: 'compliance',
    label: 'Compliance',
    angle: 54,
    // Shield-check icon path
    iconPath: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4',
  },
  {
    id: 'communication',
    label: 'Comms',
    angle: 126,
    // Message-circle icon path
    iconPath: 'M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z',
  },
  {
    id: 'finance',
    label: 'Finance',
    angle: 198,
    // Dollar-sign icon path
    iconPath: 'M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
  },
];

// Animation variants
const hubVariants = {
  hidden: { opacity: 0, scale: 0 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      delay: 0.3,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const lineVariants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: (i: number) => ({
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: {
        duration: 0.6,
        delay: 0.5 + i * 0.1,
        ease: [0.22, 1, 0.36, 1],
      },
      opacity: {
        duration: 0.2,
        delay: 0.5 + i * 0.1,
      },
    },
  }),
};

const nodeVariants = {
  hidden: { opacity: 0, scale: 0 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4,
      delay: 0.9 + i * 0.1,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const particleVariants = {
  hidden: { opacity: 0 },
  visible: (i: number) => ({
    opacity: 0.4,
    transition: {
      duration: 0.4,
      delay: 1.4 + i * 0.05,
    },
  }),
};

// Department node component
function DepartmentNode({
  department,
  index,
  cx,
  cy,
}: {
  department: (typeof departments)[0];
  index: number;
  cx: number;
  cy: number;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.g
      custom={index}
      initial="hidden"
      animate="visible"
      variants={nodeVariants}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ cursor: 'pointer' }}
    >
      {/* Node shadow */}
      <circle
        cx={cx}
        cy={cy + 2}
        r={30}
        fill="rgba(0,0,0,0.05)"
      />

      {/* Node circle */}
      <motion.circle
        cx={cx}
        cy={cy}
        r={30}
        fill="white"
        stroke={isHovered ? '#E8863A' : '#E2E8F0'}
        strokeWidth={2}
        animate={{
          r: isHovered ? 33 : 30,
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Icon */}
      <g transform={`translate(${cx}, ${cy}) scale(0.5) translate(-24, -24)`}>
        <path
          d={department.iconPath}
          stroke={isHovered ? '#E8863A' : '#2954A3'}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          style={{ transition: 'stroke 0.3s' }}
        />
      </g>

      {/* Label */}
      <text
        x={cx}
        y={cy + 50}
        textAnchor="middle"
        fill="#64748B"
        fontSize={12}
        fontWeight={500}
        fontFamily="Inter, system-ui, sans-serif"
      >
        {department.label}
      </text>
    </motion.g>
  );
}

// Floating particle component
function FloatingParticle({
  cx,
  cy,
  size,
  color,
  delay,
  duration,
  index,
}: {
  cx: number;
  cy: number;
  size: number;
  color: string;
  delay: number;
  duration: number;
  index: number;
}) {
  return (
    <motion.circle
      cx={cx}
      cy={cy}
      r={size}
      fill={color}
      custom={index}
      initial="hidden"
      animate="visible"
      variants={particleVariants}
    >
      <animate
        attributeName="cy"
        values={`${cy};${cy - 8};${cy}`}
        dur={`${duration}s`}
        repeatCount="indefinite"
        begin={`${delay}s`}
      />
      <animate
        attributeName="cx"
        values={`${cx};${cx + 5};${cx}`}
        dur={`${duration * 1.2}s`}
        repeatCount="indefinite"
        begin={`${delay}s`}
      />
    </motion.circle>
  );
}

// Generate curved path between two points
function generateCurvedPath(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  curvature: number = 0.3
): string {
  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2;

  // Calculate perpendicular offset for curve
  const dx = x2 - x1;
  const dy = y2 - y1;
  const length = Math.sqrt(dx * dx + dy * dy);

  // Perpendicular direction
  const perpX = -dy / length;
  const perpY = dx / length;

  // Control point with curvature
  const ctrlX = midX + perpX * length * curvature;
  const ctrlY = midY + perpY * length * curvature;

  return `M ${x1} ${y1} Q ${ctrlX} ${ctrlY} ${x2} ${y2}`;
}

// Particles data
const particles = [
  { cx: 80, cy: 100, size: 4, color: '#2954A3', delay: 0, duration: 4 },
  { cx: 520, cy: 120, size: 3, color: '#E8863A', delay: 0.5, duration: 3.5 },
  { cx: 150, cy: 380, size: 5, color: '#D94545', delay: 0.2, duration: 4.5 },
  { cx: 450, cy: 400, size: 3, color: '#2954A3', delay: 0.7, duration: 3.8 },
  { cx: 100, cy: 250, size: 4, color: '#E8863A', delay: 0.3, duration: 4.2 },
  { cx: 500, cy: 280, size: 3, color: '#D94545', delay: 0.8, duration: 3.6 },
  { cx: 200, cy: 80, size: 4, color: '#2954A3', delay: 0.4, duration: 4 },
  { cx: 400, cy: 420, size: 5, color: '#E8863A', delay: 0.1, duration: 3.9 },
  { cx: 550, cy: 200, size: 3, color: '#D94545', delay: 0.6, duration: 4.3 },
  { cx: 60, cy: 350, size: 4, color: '#2954A3', delay: 0.9, duration: 3.7 },
];

// CPU icon path for hub
const cpuIconPath = 'M9 9h6v6H9zM4 4v4h4M20 4v4h-4M4 20v-4h4M20 20v-4h-4M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3';

export default function ConnectedOperations() {
  // Center of the illustration
  const centerX = 300;
  const centerY = 250;
  const radius = 150;

  // Calculate node positions
  const nodePositions = departments.map((dept) => {
    const angleRad = (dept.angle * Math.PI) / 180;
    return {
      x: centerX + radius * Math.cos(angleRad),
      y: centerY + radius * Math.sin(angleRad),
    };
  });

  return (
    <div className="relative w-full h-full">
      {/* Background gradient blob */}
      <div
        className="absolute"
        style={{
          width: '500px',
          height: '500px',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          background:
            'radial-gradient(circle, rgba(232, 134, 58, 0.08) 0%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }}
      />

      <svg
        viewBox="0 0 600 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        style={{ overflow: 'visible' }}
      >
        {/* Gradient definitions */}
        <defs>
          <linearGradient
            id="lineGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#2954A3" />
            <stop offset="100%" stopColor="#E8863A" />
          </linearGradient>

          <linearGradient id="hubGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E8863A" />
            <stop offset="100%" stopColor="#D94545" />
          </linearGradient>

          <filter id="hubGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="nodeShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.1" />
          </filter>

          {/* Path definitions for animated dots */}
          {nodePositions.map((pos, i) => (
            <path
              key={`path-def-${i}`}
              id={`connectionPath${i}`}
              d={generateCurvedPath(
                centerX,
                centerY,
                pos.x,
                pos.y,
                i % 2 === 0 ? 0.2 : -0.2
              )}
            />
          ))}
        </defs>

        {/* Floating particles (background) */}
        {particles.map((particle, i) => (
          <FloatingParticle key={`particle-${i}`} {...particle} index={i} />
        ))}

        {/* Connection lines */}
        {nodePositions.map((pos, i) => (
          <motion.path
            key={`line-${i}`}
            d={generateCurvedPath(
              centerX,
              centerY,
              pos.x,
              pos.y,
              i % 2 === 0 ? 0.2 : -0.2
            )}
            stroke="url(#lineGradient)"
            strokeWidth={2}
            fill="none"
            custom={i}
            initial="hidden"
            animate="visible"
            variants={lineVariants}
            style={{
              strokeDasharray: '8 12',
            }}
          >
            {/* Animated dash flow */}
            <animate
              attributeName="stroke-dashoffset"
              values="100;0"
              dur={`${3 + i * 0.3}s`}
              repeatCount="indefinite"
            />
          </motion.path>
        ))}

        {/* Animated dots traveling along paths */}
        {nodePositions.map((_, i) => (
          <circle key={`dot-${i}`} r={4} fill="#E8863A">
            <animateMotion
              dur={`${3 + i * 0.2}s`}
              repeatCount="indefinite"
              begin={`${i * 0.3}s`}
            >
              <mpath href={`#connectionPath${i}`} />
            </animateMotion>
          </circle>
        ))}

        {/* Central hub */}
        <motion.g initial="hidden" animate="visible" variants={hubVariants}>
          {/* Hub glow */}
          <circle
            cx={centerX}
            cy={centerY}
            r={48}
            fill="url(#hubGradient)"
            opacity={0.2}
            filter="url(#hubGlow)"
          />

          {/* Hub circle */}
          <motion.circle
            cx={centerX}
            cy={centerY}
            r={40}
            fill="url(#hubGradient)"
            filter="url(#hubGlow)"
            animate={{
              r: [40, 42, 40],
            }}
            transition={{
              duration: 3,
              ease: 'easeInOut',
              repeat: Infinity,
            }}
          />

          {/* Hub icon - CPU */}
          <g transform={`translate(${centerX}, ${centerY}) scale(0.667) translate(-12, -12)`}>
            <path
              d={cpuIconPath}
              stroke="white"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </motion.g>

        {/* Department nodes */}
        {departments.map((dept, i) => (
          <DepartmentNode
            key={dept.id}
            department={dept}
            index={i}
            cx={nodePositions[i].x}
            cy={nodePositions[i].y}
          />
        ))}
      </svg>
    </div>
  );
}
