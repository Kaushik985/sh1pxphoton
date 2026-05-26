import { CompassStar } from "@/components/decorative/CompassStar";
import { SCHEDULE } from "@/lib/content";

export function Schedule() {
  return (
    <section
      id="schedule"
      className="relative py-20 sm:py-28 md:py-40 blueprint-grid overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4A017]/20 to-transparent" />
      <CompassStar className="absolute top-[20%] right-[-5%] w-40 sm:w-64 lg:w-[300px] h-40 sm:h-64 lg:h-[300px] opacity-20 pointer-events-none hidden sm:block" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <div className="text-[10px] tracking-[0.3em] uppercase text-[#D4A017] font-medium mb-4 sm:mb-6">
            The Program
          </div>
          <h2 className="font-serif text-[2.2rem] sm:text-[3rem] md:text-[4.5rem] leading-[1] tracking-[-0.03em] text-white/90">
            48 hours.
            <br />
            One arc.
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-3 sm:left-4 md:left-[110px] top-0 bottom-0 w-px bg-gradient-to-b from-[#D4A017]/40 via-[#D4A017]/20 to-transparent" />

          <div className="space-y-0">
            {SCHEDULE.map(event => (
              <div
                key={`${event.day}-${event.time}-${event.title}`}
                className="relative group pl-10 sm:pl-12 md:pl-[150px] py-5 sm:py-6 md:py-7 border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors"
              >
                <div className="absolute left-[8px] sm:left-[12px] md:left-[106px] top-7 sm:top-8 md:top-9 w-2 h-2 sm:w-[9px] sm:h-[9px] rounded-full border border-[#D4A017]/60 bg-[#0a0a0a] group-hover:bg-[#D4A017]/30 transition-colors" />

                <div className="text-[10px] sm:text-[11px] tracking-[0.1em] text-[#D4A017]/80 font-medium mb-1.5 md:mb-0 md:absolute md:left-0 md:top-9 md:w-[90px] md:text-right">
                  <span className="md:block">
                    <span className="text-[#D4A017]/50 mr-1">{event.day}</span>
                    {event.time}
                  </span>
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-1.5 sm:mb-2">
                    <h3 className="font-serif text-lg sm:text-xl md:text-2xl text-white/90 tracking-[-0.02em]">
                      {event.title}
                    </h3>
                    <span className="text-[8px] sm:text-[9px] tracking-[0.2em] uppercase text-[#D4A017]/60 border border-[#D4A017]/20 px-1.5 sm:px-2 py-0.5">
                      {event.tag}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-white/45 leading-relaxed max-w-md">
                    {event.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
