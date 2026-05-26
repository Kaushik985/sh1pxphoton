import { EVENT, STATS } from "@/lib/content";

export function About() {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 md:py-40 overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4A017]/20 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="grid md:grid-cols-2 gap-10 sm:gap-16 md:gap-24 items-start">
          <div>
            <div className="text-[10px] tracking-[0.3em] uppercase text-[#D4A017] font-medium mb-4 sm:mb-6">
              The Hackathon
            </div>
            <h2 className="font-serif text-[2.2rem] sm:text-[3rem] md:text-[3.5rem] lg:text-[4.5rem] leading-[1] tracking-[-0.03em] text-white/90 mb-6 sm:mb-8">
              Hack it.
              <br />
              Ship it.
              <br />
              Show it.
            </h2>
            <div className="w-12 h-px bg-[#D4A017]/40 mb-6 sm:mb-8" />
            <p className="font-serif italic text-base sm:text-lg text-white/40 leading-relaxed">
              "If it doesn't ship, it doesn't count."
            </p>
          </div>

          <div className="space-y-6 sm:space-y-8 pt-0 md:pt-4">
            <p className="text-sm sm:text-[15px] text-white/65 leading-[1.8]">
              {EVENT.blurb}
            </p>
            <p className="text-sm sm:text-[15px] text-white/65 leading-[1.8]">
              Run by the people behind{" "}
              <span className="text-white/90">Ship Studio</span> and{" "}
              <span className="text-white/90">Photon</span>. Built for people
              who would rather build something tonight than talk about it for a
              quarter.
            </p>

            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-6 sm:pt-8 border-t border-white/5">
              {STATS.map(stat => (
                <div key={stat.label}>
                  <div className="font-serif text-[1.6rem] sm:text-[2rem] md:text-[2.4rem] leading-none text-[#D4A017] tracking-[-0.02em] mb-1.5 sm:mb-2">
                    {stat.value}
                  </div>
                  <div className="text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-white/40">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
