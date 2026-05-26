import { motion } from "framer-motion";
import { ROLES } from "@/lib/content";

export function WhoSection() {
  return (
    <section
      id="who"
      className="relative py-20 sm:py-28 md:py-40 overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4A017]/20 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="mb-12 sm:mb-16 md:mb-20 max-w-3xl">
          <div className="text-[10px] tracking-[0.3em] uppercase text-[#D4A017] font-medium mb-4 sm:mb-6">
            Who we're looking for
          </div>
          <h2 className="font-serif text-[2.2rem] sm:text-[3rem] md:text-[4rem] leading-[1.05] tracking-[-0.03em] text-white/90">
            Builders who can't sit still.
            <br />
            <span className="text-white/50">
              Designers with strong opinions.
            </span>
            <br />
            <span className="text-white/30">
              Founders allergic to slow weeks.
            </span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-4 sm:gap-5">
          {ROLES.map((role, i) => (
            <motion.div
              key={role.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group flex flex-col border border-white/5 hover:border-[#D4A017]/30 transition-colors p-6 sm:p-8 md:p-10"
            >
              <div className="flex items-center justify-between mb-6 sm:mb-8">
                <h3 className="font-serif text-2xl sm:text-3xl text-white/90 tracking-[-0.02em]">
                  {role.title}
                </h3>
                <span className="text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-[#D4A017]/70 border border-[#D4A017]/20 px-2 py-1">
                  {role.count}
                </span>
              </div>
              <p className="text-sm sm:text-[15px] text-white/55 leading-relaxed mb-6 sm:mb-8">
                {role.detail}
              </p>
              <ul className="space-y-2 sm:space-y-3 mt-auto pt-4 sm:pt-6 border-t border-white/5">
                {role.bullets.map(bullet => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-white/60"
                  >
                    <span className="text-[#D4A017] mt-0.5 shrink-0">·</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
