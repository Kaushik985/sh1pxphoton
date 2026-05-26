import { SPONSORS } from "@/lib/content";

export function Sponsors() {
  return (
    <section className="relative py-16 sm:py-20 md:py-24 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4A017]/20 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="text-center mb-10 sm:mb-12">
          <div className="text-[10px] tracking-[0.3em] uppercase text-[#D4A017] font-medium mb-3 sm:mb-4">
            Powered by
          </div>
          <h2 className="font-serif text-[1.6rem] sm:text-[2rem] md:text-[2.5rem] leading-[1.1] tracking-[-0.03em] text-white/90">
            Sponsors & partners.
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 sm:gap-4">
          {SPONSORS.map((sponsor, i) => {
            const isPlaceholder = sponsor.status === "placeholder";
            const className = `flex items-center justify-center text-center h-20 sm:h-24 border transition-colors px-2 ${
              isPlaceholder
                ? "border-dashed border-white/10 text-white/25 hover:border-white/20"
                : "border-white/10 text-white/80 hover:border-[#D4A017]/40 hover:text-[#D4A017]"
            }`;
            const key = `${sponsor.name}-${i}`;

            if (sponsor.url) {
              return (
                <a
                  key={key}
                  href={sponsor.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={className}
                >
                  <span className="text-xs sm:text-sm font-medium tracking-wide">
                    {sponsor.name}
                  </span>
                </a>
              );
            }
            return (
              <div key={key} className={className}>
                <span className="text-xs sm:text-sm font-medium tracking-wide">
                  {sponsor.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
