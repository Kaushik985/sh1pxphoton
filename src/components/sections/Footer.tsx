import { SmallStar } from "@/components/decorative/SmallStar";
import { EVENT, SOCIAL_LINKS } from "@/lib/content";

export function Footer() {
  return (
    <footer className="relative py-10 sm:py-16 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6">
          <div className="flex items-center gap-3">
            <span className="font-serif text-base sm:text-lg text-white/60">
              Ship
            </span>
            <SmallStar className="w-2 h-2 sm:w-2.5 sm:h-2.5 text-[#D4A017]/40" />
            <span className="font-serif text-base sm:text-lg text-white/60">
              {EVENT.venue.split(",")[0]}
            </span>
          </div>

          <div className="flex items-center gap-6 sm:gap-8">
            {SOCIAL_LINKS.map(link => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] sm:text-[11px] tracking-[0.15em] uppercase text-white/30 hover:text-[#D4A017] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <span className="text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-white/20">
            High Signal · Low Noise
          </span>
        </div>
      </div>
    </footer>
  );
}
