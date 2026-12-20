import { useEffect, useState } from 'react';
import { Building2, Menu, X } from 'lucide-react';
import { BUSINESS, NAV_LINKS } from '../data/business';

interface HeaderProps {
  onNavigateQuote: () => void;
}

export function Header({ onNavigateQuote }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handleQuoteClick = () => {
    setMobileOpen(false);
    onNavigateQuote();
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#0B0F19]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-[#0B0F19]/80 backdrop-blur-sm border-b border-white/5'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="inline-flex items-center gap-2.5 text-base font-bold tracking-tight text-[#F9FAFB] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#2563EB] text-white shrink-0">
            <Building2 className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
          <span className="font-[var(--font-display)] tracking-wide">{BUSINESS.shortName}</span>
        </a>

        {/* Zone 2: Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#D1D5DB] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#3B82F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action & Mobile Menu Button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleQuoteClick}
            className="hidden md:inline-flex items-center justify-center rounded-md bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white hover:bg-[#3B82F6] active:bg-[#1D4ED8] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F19]"
          >
            Get a Quote
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-md border border-white/15 bg-[#111827] text-[#F9FAFB] hover:bg-[#1F2937] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-white/10 bg-[#0B0F19] px-5 pb-6 pt-3"
        >
          <div className="flex flex-col divide-y divide-white/10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[48px] items-center text-base font-medium text-[#E5E7EB] hover:text-[#3B82F6] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={handleQuoteClick}
            className="mt-4 flex min-h-[48px] w-full items-center justify-center rounded-md bg-[#2563EB] px-5 py-3 text-base font-semibold text-white hover:bg-[#3B82F6] transition-colors cursor-pointer"
          >
            Get a Quote
          </button>
        </nav>
      )}
    </header>
  );
}
