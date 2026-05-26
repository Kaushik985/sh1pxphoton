import { motion } from "framer-motion";
import { PRIZES } from "@/lib/content";

export function Prizes() {
  return (
    <section
      id="prizes"
      className="relative py-20 sm:py-28 md:py-40 overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4A017]/20 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <div className="text-[10px] tracking-[0.3em] uppercase text-[#D4A017] font-medium mb-4 sm:mb-6">
            The Stakes
          </div>
          <h2 className="font-serif text-[2.2rem] sm:text-[3rem] md:text-[4rem] leading-[1] tracking-[-0.03em] text-white/90">
            Three ways to win.
          </h2>
          <p className="mt-4 sm:mt-6 text-xs sm:text-sm text-white/40 max-w-md mx-auto">
            Prize amounts finalize with sponsors. Bragging rights ship day one.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 sm:gap-5">
          {PRIZES.map((prize, i) => (
            <motion.div
              key={prize.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative border border-white/5 hover:border-[#D4A017]/30 transition-colors p-6 sm:p-8 md:p-10 flex flex-col items-start"
            >
              <span
                className="text-3xl sm:text-4xl mb-4 sm:mb-6"
                aria-hidden="true"
              >
                {prize.emoji}
              </span>
              <div className="text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-[#D4A017]/80 mb-2 sm:mb-3">
                {prize.title}
              </div>
              <div className="font-serif text-2xl sm:text-3xl md:text-4xl text-white/90 tracking-[-0.02em] mb-4 sm:mb-6">
                {prize.amount}
              </div>
              <p className="text-xs sm:text-sm text-white/50 leading-relaxed">
                {prize.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
