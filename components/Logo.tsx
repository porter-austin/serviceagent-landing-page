'use client';

import { useState } from 'react';
import Image from 'next/image';

interface LogoProps {
  className?: string;
  width?: number;
  height?: number;
}

export default function Logo({ className = '', width = 180, height = 40 }: LogoProps) {
  const [imageError, setImageError] = useState(false);

  if (imageError) {
    // Text fallback when logo image is not available
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent-orange rounded-lg flex items-center justify-center">
          <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-white">
            <polygon points="12,2 22,20 2,20" fill="currentColor" />
          </svg>
        </div>
        <span className="text-xl font-bold text-text-dark">
          Service<span className="text-primary">Agent</span>
        </span>
      </div>
    );
  }

  return (
    <Image
      src="/ServiceAgent_new_logo_transparent.png"
      alt="ServiceAgent"
      width={width}
      height={height}
      className={`h-10 w-auto ${className}`}
      onError={() => setImageError(true)}
      priority
    />
  );
}
