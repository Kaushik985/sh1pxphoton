import { EVENT } from "@/lib/content";
import { useCountdown } from "@/lib/hooks/useCountdown";

function Cell({ value, label }: { value: number; label: string }) {
  const display = String(value).padStart(2, "0");
  return (
    <div className="flex flex-col items-center min-w-[60px] sm:min-w-[80px]">
      <div className="font-serif text-[2.5rem] sm:text-[4rem] md:text-[5rem] leading-none text-white tracking-[-0.03em] tabular-nums">
        {display}
      </div>
      <div className="mt-2 text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-[#D4A017]/70">
        {label}
      </div>
    </div>
  );
}

export function Countdown() {
  const { days, hours, minutes, seconds, isLive } = useCountdown(
    EVENT.startISO,
  );

  return (
    <section
      id="countdown"
      className="relative py-16 sm:py-20 md:py-24 overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4A017]/20 to-transparent" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-10 text-center">
        <div className="text-[10px] tracking-[0.3em] uppercase text-[#D4A017] font-medium mb-4 sm:mb-6">
          {isLive ? "Live now" : "Starts in"}
        </div>

        {isLive ? (
          <div className="font-serif text-[2rem] sm:text-[3rem] md:text-[4rem] leading-[1.05] tracking-[-0.03em] text-white/90">
            We're live —<br />
            <span className="text-[#D4A017]">welcome to Photon House.</span>
          </div>
        ) : (
          <div className="flex items-end justify-center gap-3 sm:gap-6 md:gap-10">
            <Cell value={days} label="Days" />
            <span className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#D4A017]/40 pb-3">
              :
            </span>
            <Cell value={hours} label="Hours" />
            <span className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#D4A017]/40 pb-3">
              :
            </span>
            <Cell value={minutes} label="Minutes" />
            <span className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#D4A017]/40 pb-3">
              :
            </span>
            <Cell value={seconds} label="Seconds" />
          </div>
        )}

        <p className="mt-6 sm:mt-8 text-xs sm:text-sm text-white/40">
          {EVENT.dateLabel} · {EVENT.hoursLabel}
        </p>
      </div>
    </section>
  );
}
