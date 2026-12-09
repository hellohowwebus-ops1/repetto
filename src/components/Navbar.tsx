import React from 'react';
import { Menu, X } from 'lucide-react';

import { LOGO_URL } from '../data/catalog';

export type ActiveNavSection = 'studio' | 'catalog' | 'manufacturing' | 'bag';

interface NavbarProps {
  activeNav: ActiveNavSection;
  bagCount: number;
  onSelectStudio: () => void;
  onOpenCatalog: () => void;
  onSelectManufacturing: () => void;
  onOpenBag: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeNav,
  bagCount,
  onSelectStudio,
  onOpenCatalog,
  onSelectManufacturing,
  onOpenBag,
}) => {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const navItems: Array<{ id: ActiveNavSection; label: string; action: () => void }> = [
    { id: 'studio', label: '3D Studio', action: onSelectStudio },
    { id: 'catalog', label: 'Full Catalog', action: onOpenCatalog },
    { id: 'manufacturing', label: 'Manufacturing', action: onSelectManufacturing },
    { id: 'bag', label: 'Inquiry Bag', action: onOpenBag },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#070709]/82 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-10">
        {/* Zone 1: Uploaded Repetto Sports Logo */}
        <button
          type="button"
          onClick={onSelectStudio}
          className="flex items-center whitespace-nowrap shrink-0 cursor-pointer transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E64A19] rounded-sm"
          aria-label="Repetto Sports Home"
        >
          <img
            src={LOGO_URL}
            alt="Repetto Sports"
            className="h-8 w-auto object-contain sm:h-9"
          />
        </button>

        {/* Zone 2: Primary Nav Links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          {navItems.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.action}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E64A19] rounded-sm ${
                  isActive ? 'text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {item.label}
                {item.id === 'bag' && bagCount > 0 && (
                  <span className="ml-1.5 font-mono text-xs text-[#FF622E] tabular-nums">
                    ({bagCount})
                  </span>
                )}
                <span
                  className={`absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[#E64A19] transition-transform duration-200 origin-center ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            className="inline-flex items-center gap-2 rounded-full bg-[#E64A19] px-4 py-2 text-xs font-bold text-white transition-all duration-150 hover:bg-[#FF622E] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>Inquiry Bag</span>
            {bagCount > 0 && (
              <span className="inline-flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-black/45 px-1 font-mono text-[10px] font-semibold text-white tabular-nums">
                {bagCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-zinc-200 md:hidden hover:bg-white/10 transition-colors"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#090A0E]/95 px-4 py-3 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  item.action();
                }}
                className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                  activeNav === item.id
                    ? 'bg-[#E64A19]/20 text-[#FF622E]'
                    : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                {item.id === 'bag' && bagCount > 0 && (
                  <span className="font-mono text-xs tabular-nums">{bagCount}</span>
                )}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
