import { useState } from "react";
import { EVENT, NAV_LINKS } from "@/lib/content";

function MobileMenu({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[60] md:hidden">
      <button
        type="button"
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close menu overlay"
      />
      <div className="absolute top-0 right-0 w-64 h-full bg-[#0e0e0e] border-l border-white/5 p-8 flex flex-col gap-6">
        <button
          onClick={onClose}
          className="self-end text-white/60 hover:text-[#D4A017] transition-colors"
          aria-label="Close menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <title>Close</title>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
        {NAV_LINKS.map(link => (
          <a
            key={link.href}
            href={link.href}
            onClick={onClose}
            className="text-lg font-medium tracking-[0.1em] uppercase text-white/80 hover:text-[#D4A017] transition-colors"
          >
            {link.label}
          </a>
        ))}
        <div className="mt-auto pt-8 border-t border-white/5">
          <div className="text-[11px] tracking-[0.2em] uppercase text-[#D4A017]/60">
            {EVENT.dateLabel}
          </div>
          <div className="text-[11px] tracking-[0.2em] uppercase text-white/30 mt-2">
            {EVENT.venue}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-[#0a0a0a]/80 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 flex items-center justify-between h-14">
          <div className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="text-[11px] font-medium tracking-[0.2em] uppercase text-white/80 hover:text-[#D4A017] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="md:hidden flex items-center gap-2">
            <span className="font-serif text-base text-white/80">
              S<span className="text-[#D4A017]">×</span>P
            </span>
          </div>

          <div className="text-[10px] sm:text-[11px] font-medium tracking-[0.2em] uppercase text-[#D4A017]">
            {EVENT.dateLabel}
          </div>

          <button
            onClick={() => setMenuOpen(true)}
            className="md:hidden text-white/70 hover:text-[#D4A017] transition-colors"
            aria-label="Open menu"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <title>Menu</title>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </nav>
      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
