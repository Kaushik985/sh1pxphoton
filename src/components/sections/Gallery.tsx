import { GALLERY } from "@/lib/content";

export function Gallery() {
  return (
    <section className="relative py-20 sm:py-28 md:py-32 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4A017]/20 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="mb-10 sm:mb-12 md:mb-16 max-w-2xl">
          <div className="text-[10px] tracking-[0.3em] uppercase text-[#D4A017] font-medium mb-3 sm:mb-4">
            A glimpse
          </div>
          <h2 className="font-serif text-[1.8rem] sm:text-[2.4rem] md:text-[3rem] leading-[1.1] tracking-[-0.03em] text-white/90">
            What 24 hours looks like.
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:grid-rows-2 md:auto-rows-[200px]">
          {GALLERY.map((image, i) => {
            const span =
              i === 0
                ? "md:col-span-2 md:row-span-2"
                : i === 4
                  ? "md:col-span-2"
                  : "";
            return (
              <div
                key={image.src}
                className={`group relative overflow-hidden bg-white/5 border border-white/5 ${span}`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover grayscale-[0.4] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 to-transparent" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
