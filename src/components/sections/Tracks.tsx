import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { TRACKS } from "@/lib/content";

export function Tracks() {
  return (
    <section id="tracks" className="relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4A017]/20 to-transparent" />

      <ContainerScroll
        titleComponent={
          <div className="px-4">
            <div className="text-[10px] tracking-[0.3em] uppercase text-[#D4A017] font-medium mb-4">
              Tracks we're exploring
            </div>
            <h2 className="font-serif text-[2.4rem] sm:text-[3.5rem] md:text-[5rem] leading-[1.05] tracking-[-0.03em] text-white/95">
              Pick a question.
              <br />
              <span className="text-white/55">
                Spend 48 hours answering it.
              </span>
            </h2>
          </div>
        }
      >
        <div className="h-full w-full flex flex-col justify-center gap-3 sm:gap-4 p-4 sm:p-6 md:p-10">
          {TRACKS.map(track => (
            <div
              key={track.title}
              className="group relative border border-white/10 hover:border-[#D4A017]/40 transition-colors p-4 sm:p-5 md:p-6 rounded-lg bg-[#0e0e0e]"
            >
              <div className="grid md:grid-cols-[64px_1fr] gap-3 md:gap-8 items-start">
                <div className="font-serif text-[1.8rem] sm:text-[2.2rem] md:text-[2.6rem] leading-none text-[#D4A017]/70 group-hover:text-[#D4A017] transition-colors">
                  {track.number}
                </div>
                <div>
                  <div className="text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-white/45 mb-1.5">
                    {track.title}
                  </div>
                  <h3 className="font-serif text-base sm:text-lg md:text-2xl text-white/95 tracking-[-0.02em] leading-tight mb-2 sm:mb-3">
                    {track.question}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/55 leading-relaxed max-w-2xl">
                    {track.detail}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </ContainerScroll>
    </section>
  );
}
