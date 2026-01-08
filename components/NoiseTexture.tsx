'use client';

// SVG noise filter component - renders once and can be referenced throughout the site
// Updated for warm paper texture aesthetic
export function NoiseFilter() {
  return (
    <svg className="hidden absolute" aria-hidden="true">
      <defs>
        {/* Primary noise filter - warm paper grain */}
        <filter id="noise-filter">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>

        {/* Organic blob filter for softer shapes */}
        <filter id="organic-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="40" />
        </filter>
      </defs>
    </svg>
  );
}

// Reusable noise texture overlay component - warm paper grain
export function NoiseOverlay({
  opacity = 0.04,
  className = '',
  blend = 'multiply',
}: {
  opacity?: number;
  className?: string;
  blend?: 'multiply' | 'overlay' | 'soft-light';
}) {
  return (
    <div
      className={`absolute inset-0 pointer-events-none z-[1] ${className}`}
      style={{
        filter: 'url(#noise-filter)',
        opacity,
        mixBlendMode: blend,
      }}
      aria-hidden="true"
    />
  );
}

// Gradient blob component for soft warm color accents
export function GradientBlob({
  color,
  size = 400,
  blur = 100,
  opacity = 0.05,
  position,
  className = '',
  organic = false,
}: {
  color: string;
  size?: number;
  blur?: number;
  opacity?: number;
  position: { top?: string; bottom?: string; left?: string; right?: string };
  className?: string;
  organic?: boolean;
}) {
  return (
    <div
      className={`absolute rounded-full pointer-events-none ${className}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        opacity,
        filter: organic ? 'url(#organic-blur)' : `blur(${blur}px)`,
        ...position,
      }}
      aria-hidden="true"
    />
  );
}

// Warm wave/desert curve decoration
export function WarmWave({
  color = '#C65D24',
  opacity = 0.08,
  position,
  flip = false,
  className = '',
}: {
  color?: string;
  opacity?: number;
  position: { top?: string; bottom?: string; left?: string; right?: string };
  flip?: boolean;
  className?: string;
}) {
  return (
    <svg
      className={`absolute pointer-events-none ${className}`}
      style={{
        width: '600px',
        height: '200px',
        opacity,
        transform: flip ? 'scaleX(-1)' : undefined,
        ...position,
      }}
      viewBox="0 0 600 200"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0 100C100 100 100 50 200 50C300 50 300 150 400 150C500 150 500 100 600 100V200H0V100Z"
        fill={color}
      />
    </svg>
  );
}

// Organic shape for Austin aesthetic
export function OrganicShape({
  color = '#C65D24',
  size = 300,
  opacity = 0.06,
  position,
  variant = 1,
  className = '',
}: {
  color?: string;
  size?: number;
  opacity?: number;
  position: { top?: string; bottom?: string; left?: string; right?: string };
  variant?: 1 | 2 | 3;
  className?: string;
}) {
  const paths = {
    1: 'M150,10 Q250,30 280,100 Q310,170 250,220 Q190,270 100,250 Q10,230 30,150 Q50,70 150,10 Z',
    2: 'M120,20 Q200,10 260,80 Q320,150 280,220 Q240,290 150,280 Q60,270 30,200 Q0,130 50,70 Q100,10 120,20 Z',
    3: 'M140,30 Q230,0 280,70 Q330,140 300,210 Q270,280 180,290 Q90,300 40,230 Q-10,160 30,90 Q70,20 140,30 Z',
  };

  return (
    <svg
      className={`absolute pointer-events-none ${className}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        opacity,
        ...position,
      }}
      viewBox="0 0 300 300"
      fill="none"
      aria-hidden="true"
    >
      <path d={paths[variant]} fill={color} />
    </svg>
  );
}
