'use client';

import { useState } from 'react';
import { Linkedin, MapPin } from 'lucide-react';

// Quick links data
const quickLinks = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Results', href: '#results' },
  { label: 'Industries', href: '#industries' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Book a Call', href: '#book-call' },
];

// Social link component with hover effect
function SocialLink({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: typeof Linkedin;
  label: string;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="w-10 h-10 rounded-xl flex items-center justify-center transition-all"
      style={{
        backgroundColor: isHovered ? '#E8863A' : '#334155',
        transition: 'all 0.3s ease',
      }}
    >
      <Icon size={20} style={{ color: '#FFFFFF' }} />
    </a>
  );
}

// Footer link component
function FooterLink({ href, label }: { href: string; label: string }) {
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="block transition-all"
      style={{
        color: isHovered ? '#E8863A' : '#94A3B8',
        transform: isHovered ? 'translateX(4px)' : 'translateX(0)',
        fontSize: '16px',
        transition: 'all 0.3s ease',
      }}
    >
      {label}
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden">
      {/* Clean dark background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: '#1E293B',
        }}
      />

      <div
        className="max-w-[1200px] mx-auto px-6 relative z-10"
        style={{ paddingTop: '80px', paddingBottom: '40px' }}
      >
        {/* Three-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8">
          {/* Left Column - Logo and Tagline */}
          <div className="lg:col-span-1 md:col-span-2 lg:pr-8">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #2954A3 0%, #E8863A 100%)',
                }}
              >
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
                  <polygon points="12,2 22,20 2,20" fill="#FFFFFF" />
                </svg>
              </div>
              <span
                className="text-xl font-bold font-serif"
                style={{ color: '#FFFFFF', letterSpacing: '-0.02em' }}
              >
                ServiceAgent
              </span>
            </div>

            {/* Tagline */}
            <p
              className="mt-3"
              style={{
                fontSize: '16px',
                color: '#94A3B8',
                lineHeight: 1.6,
              }}
            >
              AI agents that run your operations.
            </p>

            {/* Built in Austin */}
            <div
              className="flex items-center gap-2 mt-4"
              style={{ color: '#64748B', fontSize: '14px' }}
            >
              <MapPin size={14} style={{ color: '#E8863A' }} />
              <span>Built in Austin, TX</span>
            </div>
          </div>

          {/* Middle Column - Quick Links */}
          <div>
            <h4
              className="mb-4"
              style={{
                fontSize: '14px',
                fontWeight: 600,
                color: '#64748B',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}
            >
              Quick Links
            </h4>
            <nav className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <FooterLink key={link.href} href={link.href} label={link.label} />
              ))}
            </nav>
          </div>

          {/* Right Column - Contact Info */}
          <div>
            <h4
              className="mb-4"
              style={{
                fontSize: '14px',
                fontWeight: 600,
                color: '#64748B',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}
            >
              Get in Touch
            </h4>

            {/* Contact details */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <MapPin size={18} style={{ color: '#64748B' }} />
                <span style={{ fontSize: '16px', color: '#94A3B8' }}>
                  Austin, TX
                </span>
              </div>
            </div>

            {/* Social links */}
            <div className="flex gap-3 mt-6">
              <SocialLink
                href="https://www.linkedin.com/company/serviceagent-ai"
                icon={Linkedin}
                label="LinkedIn"
              />
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          className="w-full h-px"
          style={{
            backgroundColor: '#334155',
            marginTop: '48px',
            marginBottom: '24px',
          }}
        />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p style={{ fontSize: '14px', color: '#64748B' }}>
            &copy; {new Date().getFullYear()} ServiceAgent. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="transition-colors"
              style={{ fontSize: '14px', color: '#64748B' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#E8863A')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#64748B')}
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="transition-colors"
              style={{ fontSize: '14px', color: '#64748B' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#E8863A')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#64748B')}
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
