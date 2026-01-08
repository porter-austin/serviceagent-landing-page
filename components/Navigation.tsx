'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';

const navLinks = [
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#results', label: 'Results' },
  { href: '#roi', label: 'ROI' },
  { href: '#faq', label: 'FAQ' },
];

// Mobile menu animation variants
const mobileMenuVariants = {
  closed: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 0.2, 1],
    },
  },
  open: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// Nav link component with animated underline
function NavLink({ href, label, onClick }: { href: string; label: string; onClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <a
      href={href}
      onClick={(e) => onClick(e, href)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative text-[16px] font-medium transition-colors duration-400"
      style={{
        color: isHovered ? '#1E293B' : '#475569',
      }}
    >
      {label}
      <motion.span
        className="absolute bottom-[-4px] left-0 h-[2px]"
        style={{ backgroundColor: '#E8863A' }}
        initial={{ width: '0%' }}
        animate={{ width: isHovered ? '100%' : '0%' }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      />
    </a>
  );
}

// CTA Button
function CTAButton({ className = '' }: { className?: string }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.a
      href="https://calendly.com/serviceagent/ai-audit"
      target="_blank"
      rel="noopener noreferrer"
      className={`relative inline-flex items-center justify-center px-7 py-3.5 rounded-2xl overflow-hidden ${className}`}
      style={{ fontWeight: 600, fontSize: '16px' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      animate={{
        scale: isHovered ? 1.02 : 1,
        boxShadow: isHovered
          ? '0 8px 24px rgba(232, 134, 58, 0.35)'
          : '0 4px 12px rgba(232, 134, 58, 0.2)',
      }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Background base - orange */}
      <motion.div
        className="absolute inset-0"
        animate={{
          backgroundColor: isHovered ? '#D97A32' : '#E8863A',
        }}
        transition={{ duration: 0.4 }}
      />

      {/* Glow overlay on hover */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 50%)',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      />

      {/* Content */}
      <span className="relative z-10 flex items-center" style={{ color: '#FFFFFF' }}>
        Book a Call
        <motion.span
          className="ml-2 inline-flex"
          animate={{ x: isHovered ? 4 : 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <ArrowRight size={18} />
        </motion.span>
      </span>
    </motion.a>
  );
}

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50"
      initial={false}
      animate={{
        backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 0)',
        backdropFilter: isScrolled ? 'blur(12px)' : 'blur(0px)',
        borderBottom: isScrolled ? '1px solid #E2E8F0' : '1px solid transparent',
        boxShadow: isScrolled ? '0 2px 8px rgba(0, 0, 0, 0.04)' : '0 0 0 rgba(0, 0, 0, 0)',
      }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav className="max-w-[1200px] mx-auto px-6">
        <motion.div
          className="flex items-center justify-between"
          animate={{
            height: isScrolled ? '72px' : '84px',
          }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-3 transition-opacity duration-300 hover:opacity-80"
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, #2954A3 0%, #E8863A 100%)',
              }}
            >
              <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
                <polygon points="12,2 22,20 2,20" fill="#FFFFFF" />
              </svg>
            </div>
            <span
              className="text-[22px] font-bold font-serif"
              style={{ color: '#1E293B', letterSpacing: '-0.02em' }}
            >
              ServiceAgent
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center" style={{ gap: '40px' }}>
            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                href={link.href}
                label={link.label}
                onClick={handleNavClick}
              />
            ))}
            <CTAButton />
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-xl transition-colors duration-300"
            style={{ color: '#1E293B' }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </motion.div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={mobileMenuVariants}
            className="md:hidden"
            style={{
              backgroundColor: '#FFFFFF',
              borderTop: '1px solid #E2E8F0',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
            }}
          >
            <div className="px-4 py-2 flex flex-col">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-[15px] font-medium transition-all duration-300 py-4 px-3 rounded-xl -mx-3"
                  style={{ color: '#475569' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#1E293B';
                    e.currentTarget.style.backgroundColor = '#F8FAFC';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '#475569';
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  {link.label}
                </a>
              ))}
              <CTAButton className="mt-3 mb-2 justify-center" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

// Export CTAButton for use in other components
export { CTAButton };
