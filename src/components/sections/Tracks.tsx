import { motion } from "framer-motion";
import { TRACKS } from "@/lib/content";

export function Tracks() {
  return (
    <section
      id="tracks"
      className="relative py-20 sm:py-28 md:py-40 overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4A017]/20 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="mb-12 sm:mb-16 md:mb-20 max-w-3xl">
          <div className="text-[10px] tracking-[0.3em] uppercase text-[#D4A017] font-medium mb-4 sm:mb-6">
            Tracks we're exploring
          </div>
          <h2 className="font-serif text-[2.2rem] sm:text-[3rem] md:text-[4rem] leading-[1.05] tracking-[-0.03em] text-white/90">
            Pick a question.
            <br />
            <span className="text-white/50">Spend 24 hours answering it.</span>
          </h2>
        </div>

        <div className="space-y-4 sm:space-y-5">
          {TRACKS.map((track, i) => (
            <motion.div
              key={track.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative border border-white/5 hover:border-[#D4A017]/30 transition-colors p-6 sm:p-8 md:p-12"
            >
              <div className="grid md:grid-cols-[80px_1fr] gap-4 md:gap-12 items-start">
                <div className="font-serif text-[2rem] sm:text-[2.5rem] md:text-[3rem] leading-none text-[#D4A017]/60 group-hover:text-[#D4A017] transition-colors">
                  {track.number}
                </div>
                <div>
                  <div className="text-[10px] sm:text-[11px] tracking-[0.3em] uppercase text-white/40 mb-2 sm:mb-3">
                    {track.title}
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl md:text-3xl text-white/90 tracking-[-0.02em] leading-tight mb-3 sm:mb-4">
                    {track.question}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-white/50 leading-relaxed max-w-2xl">
                    {track.detail}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
