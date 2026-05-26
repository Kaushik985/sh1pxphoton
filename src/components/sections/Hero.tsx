import { motion } from "framer-motion";
import { CompassStar } from "@/components/decorative/CompassStar";
import { SmallStar } from "@/components/decorative/SmallStar";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { EVENT } from "@/lib/content";

export function Hero() {
  const title = EVENT.name;
  const words = title.split(" ");

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-[#0a0a0a] blueprint-grid"
    >
      <BackgroundPaths className="absolute inset-0" />

      <CompassStar className="absolute top-[10%] right-[5%] w-48 sm:w-72 lg:w-[400px] h-48 sm:h-72 lg:h-[400px] opacity-40 rotate-slow pointer-events-none" />
      <CompassStar className="absolute bottom-[15%] left-[2%] w-32 sm:w-48 lg:w-[250px] h-32 sm:h-48 lg:h-[250px] opacity-20 pointer-events-none hidden sm:block" />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,160,23,0.08)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative z-10 text-center max-w-6xl mx-auto px-4 sm:px-6 pt-20 sm:pt-14 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 sm:gap-3 mb-6 sm:mb-10"
        >
          <span className="text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-[#D4A017] font-medium">
            SH1P
          </span>
          <SmallStar className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#D4A017]/50" />
          <span className="text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-[#D4A017] font-medium">
            Photon House
          </span>
        </motion.div>

        <h1 className="font-serif text-[2.5rem] sm:text-[4rem] md:text-[5.5rem] lg:text-[7rem] leading-[1.05] tracking-[-0.015em] text-white mb-4 sm:mb-6 gold-text-glow pb-[0.12em] whitespace-nowrap">
          {words.map((word, wordIndex) => (
            <span
              key={`${word}-${wordIndex}`}
              className={
                word === "×"
                  ? "inline-block mr-3 sm:mr-4 last:mr-0 px-[0.05em] text-[#D4A017]"
                  : "inline-block mr-3 sm:mr-4 last:mr-0 px-[0.05em] text-transparent bg-clip-text bg-gradient-to-b from-white to-white/70"
              }
            >
              {word.split("").map((letter, letterIndex) => (
                <motion.span
                  key={`${word}-${wordIndex}-${letterIndex}`}
                  initial={{ y: 80, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    delay: wordIndex * 0.1 + letterIndex * 0.03,
                    type: "spring",
                    stiffness: 150,
                    damping: 25,
                  }}
                  className="inline-block"
                >
                  {letter}
                </motion.span>
              ))}
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="inline-flex items-center gap-2 mb-4 sm:mb-6 px-3 py-1.5 border border-[#D4A017]/30 bg-[#D4A017]/[0.06]"
        >
          <span className="text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-[#D4A017] font-semibold">
            48-Hour Hackathon
          </span>
          <span className="text-[#D4A017]/40">·</span>
          <span className="text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-[#D4A017]/70">
            Build · Ship · Demo
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="font-serif italic text-base sm:text-lg md:text-xl lg:text-2xl text-white/60 max-w-2xl mx-auto mb-6 sm:mb-10 leading-relaxed px-2"
        >
          {EVENT.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="inline-flex flex-col items-center gap-1.5 sm:gap-2 mb-8 sm:mb-12"
        >
          <div className="text-[10px] sm:text-[11px] tracking-[0.3em] uppercase text-[#D4A017]/80 font-medium">
            {EVENT.dateLabel}
          </div>
          <div className="text-base sm:text-lg md:text-xl font-light tracking-wide text-white/90">
            {EVENT.hoursLabel} · {EVENT.venue}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
        >
          <a
            href="#register"
            className="group inline-flex items-center gap-3 bg-[#D4A017] text-[#0a0a0a] px-8 sm:px-10 py-3.5 sm:py-4 text-xs sm:text-sm font-semibold tracking-[0.15em] uppercase transition-all hover:bg-[#e8b520] hover:shadow-[0_0_40px_rgba(212,160,23,0.3)] active:scale-[0.98]"
          >
            {EVENT.registerCtaLabel}
            <svg
              className="w-4 h-4 transition-transform group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <title>Arrow</title>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
          <a
            href="#tracks"
            className="inline-flex items-center gap-2 border border-white/15 text-white/80 hover:text-white hover:border-[#D4A017]/40 px-6 py-3.5 sm:py-4 text-xs sm:text-sm font-medium tracking-[0.15em] uppercase transition-all"
          >
            See the tracks
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between px-4 sm:px-6 md:px-10 pb-4 sm:pb-6 z-10">
        <span className="text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-white/30">
          High Signal · Low Noise
        </span>
        <span className="text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-white/30">
          {EVENT.cohortLabel}
        </span>
      </div>
    </section>
  );
}
