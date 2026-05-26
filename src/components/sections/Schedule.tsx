import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { SCHEDULE } from "@/lib/content";

export function Schedule() {
  return (
    <section id="schedule" className="relative blueprint-grid overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4A017]/20 to-transparent" />

      <ContainerScroll
        titleComponent={
          <div className="px-4">
            <div className="text-[10px] tracking-[0.3em] uppercase text-[#D4A017] font-medium mb-4">
              The Program
            </div>
            <h2 className="font-serif text-[2.4rem] sm:text-[3.5rem] md:text-[5rem] leading-[1.05] tracking-[-0.03em] text-white/95">
              24 hours.
              <br />
              <span className="text-white/55">One arc.</span>
            </h2>
          </div>
        }
      >
        <div className="h-full w-full overflow-y-auto px-4 sm:px-6 md:px-10 py-4 sm:py-6">
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-3 sm:left-4 md:left-[110px] top-0 bottom-0 w-px bg-gradient-to-b from-[#D4A017]/40 via-[#D4A017]/20 to-transparent" />

            {SCHEDULE.map(event => (
              <div
                key={`${event.day}-${event.time}-${event.title}`}
                className="relative group pl-10 sm:pl-12 md:pl-[150px] py-3 sm:py-4 md:py-5 border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors"
              >
                <div className="absolute left-[8px] sm:left-[12px] md:left-[106px] top-5 sm:top-6 md:top-7 w-2 h-2 sm:w-[9px] sm:h-[9px] rounded-full border border-[#D4A017]/60 bg-[#0a0a0a] group-hover:bg-[#D4A017]/30 transition-colors" />

                <div className="text-[10px] sm:text-[11px] tracking-[0.1em] text-[#D4A017]/80 font-medium mb-1 md:mb-0 md:absolute md:left-0 md:top-7 md:w-[90px] md:text-right">
                  <span className="md:block">
                    <span className="text-[#D4A017]/50 mr-1">{event.day}</span>
                    {event.time}
                  </span>
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="font-serif text-base sm:text-lg md:text-xl text-white/95 tracking-[-0.02em]">
                      {event.title}
                    </h3>
                    <span className="text-[8px] sm:text-[9px] tracking-[0.2em] uppercase text-[#D4A017]/60 border border-[#D4A017]/20 px-1.5 py-0.5">
                      {event.tag}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-white/50 leading-relaxed max-w-lg">
                    {event.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </ContainerScroll>
    </section>
  );
}
