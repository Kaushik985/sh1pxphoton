import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQ as FAQ_ITEMS } from "@/lib/content";

export function FAQ() {
  return (
    <section
      id="faq"
      className="relative py-20 sm:py-28 md:py-40 overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4A017]/20 to-transparent" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="mb-10 sm:mb-12 md:mb-16">
          <div className="text-[10px] tracking-[0.3em] uppercase text-[#D4A017] font-medium mb-3 sm:mb-4">
            Questions
          </div>
          <h2 className="font-serif text-[2rem] sm:text-[2.8rem] md:text-[3.5rem] leading-[1.05] tracking-[-0.03em] text-white/90">
            The things you'd ask first.
          </h2>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {FAQ_ITEMS.map(item => (
            <AccordionItem
              key={item.q}
              value={item.q}
              className="border-white/10"
            >
              <AccordionTrigger className="font-serif text-base sm:text-lg md:text-xl text-white/90 hover:no-underline hover:text-[#D4A017] tracking-[-0.01em] py-5 sm:py-6">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm sm:text-[15px] text-white/55 leading-relaxed pb-5 sm:pb-6 pr-6">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
