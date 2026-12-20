import { Building2 } from 'lucide-react';
import { BUSINESS, NAV_LINKS } from '../data/business';
import { buildTelUrl } from '../utils/inquiry';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080B12] pb-24 pt-12 sm:pb-14">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Company Info */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 text-base font-bold tracking-wide text-[#F9FAFB]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#2563EB] text-white shrink-0">
                <Building2 className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <span>{BUSINESS.name}</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9CA3AF]">
              {BUSINESS.address}
            </p>
            <p className="mt-2 text-sm text-[#D1D5DB] tabular-nums">
              <a href={buildTelUrl()} className="hover:text-[#3B82F6] transition-colors">
                {BUSINESS.phoneDisplay}
              </a>
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-[#F9FAFB]">Quick Links</h3>
            <ul className="mt-3 grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-[#9CA3AF]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-[#F9FAFB] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-[#F9FAFB]">Working Hours</h3>
            <p className="mt-3 text-sm text-[#D1D5DB]">{BUSINESS.hoursFull}</p>
            <p className="mt-1 text-xs text-[#9CA3AF]">{BUSINESS.category}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-[#9CA3AF] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 SD Construction &amp; Infra Developers. All rights reserved.</p>
          <p className="tabular-nums">5.0 ★ Rated · 22 Google Reviews</p>
        </div>
      </div>
    </footer>
  );
}
