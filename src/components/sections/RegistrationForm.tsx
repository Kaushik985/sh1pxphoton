import { useMutation, useQuery } from "convex/react";
import { type FormEvent, useRef, useState } from "react";
import { toast } from "sonner";
import { CompassStar } from "@/components/decorative/CompassStar";
import { SmallStar } from "@/components/decorative/SmallStar";
import { EVENT } from "@/lib/content";
import { api } from "../../../convex/_generated/api";

export function RegistrationForm() {
  const register = useMutation(api.registrations.register);
  const registrationCount = useQuery(api.registrations.getRegistrationCount);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (isSubmitting) return;

    const form = formRef.current;
    if (!form) return;

    const formData = new FormData(form);
    const name = (formData.get("name") as string)?.trim();
    const email = (formData.get("email") as string)?.trim();
    const company = (formData.get("company") as string)?.trim();
    const role = (formData.get("role") as string)?.trim();
    const whatBuilding = (formData.get("whatBuilding") as string)?.trim();

    if (!name || !email) {
      toast.error("Name and email are required.");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await register({
        name,
        email,
        company: company || undefined,
        role: role || undefined,
        whatBuilding: whatBuilding || undefined,
      });

      if (result.success) {
        setIsRegistered(true);
        toast.success("You're in! Check your email for confirmation.");
      } else {
        toast.info(result.message);
        if (result.message.includes("already registered")) {
          setIsRegistered(true);
        }
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isRegistered) {
    return (
      <section
        id="register"
        className="relative py-20 sm:py-28 md:py-40 overflow-hidden"
      >
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4A017]/20 to-transparent" />
        <div className="max-w-2xl mx-auto px-4 sm:px-6 md:px-10 text-center">
          <SmallStar className="w-6 h-6 sm:w-8 sm:h-8 text-[#D4A017] mx-auto mb-6 sm:mb-8" />
          <h2 className="font-serif text-[2rem] sm:text-[3rem] md:text-[4rem] leading-[1] tracking-[-0.03em] text-white/90 mb-4 sm:mb-6">
            You're locked in.
          </h2>
          <p className="text-white/55 text-base sm:text-lg mb-4 px-4">
            Confirmation is headed to your inbox. See you {EVENT.dateLabel} at{" "}
            {EVENT.venue}.
          </p>
          <div className="inline-flex items-center gap-2 mt-4 sm:mt-6">
            <span className="w-2 h-2 rounded-full bg-[#D4A017] animate-pulse" />
            <span className="text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-[#D4A017]/80">
              {registrationCount !== undefined
                ? `${registrationCount} registered`
                : "Loading…"}
            </span>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="register"
      className="relative py-20 sm:py-28 md:py-40 blueprint-grid overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4A017]/20 to-transparent" />
      <CompassStar className="absolute bottom-[10%] left-[-5%] w-32 sm:w-48 lg:w-[200px] h-32 sm:h-48 lg:h-[200px] opacity-20 pointer-events-none hidden sm:block" />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="text-center mb-8 sm:mb-12">
          <div className="text-[10px] tracking-[0.3em] uppercase text-[#D4A017] font-medium mb-4 sm:mb-6">
            Register
          </div>
          <h2 className="font-serif text-[2rem] sm:text-[3rem] md:text-[4rem] leading-[1] tracking-[-0.03em] text-white/90 mb-3 sm:mb-4">
            Claim your spot.
          </h2>
          <p className="text-xs sm:text-sm text-white/45 px-4">
            Limited capacity. We confirm via email within a day.
          </p>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="space-y-3 sm:space-y-4"
        >
          <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
            <div>
              <label
                htmlFor="reg-name"
                className="block text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-white/45 mb-1.5 sm:mb-2"
              >
                Full Name <span className="text-[#D4A017]">*</span>
              </label>
              <input
                id="reg-name"
                name="name"
                type="text"
                required
                placeholder="Your name"
                className="w-full bg-white/[0.04] border border-white/10 px-3 sm:px-4 py-3 sm:py-3.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#D4A017]/50 focus:bg-white/[0.06] transition-all"
              />
            </div>
            <div>
              <label
                htmlFor="reg-email"
                className="block text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-white/45 mb-1.5 sm:mb-2"
              >
                Email <span className="text-[#D4A017]">*</span>
              </label>
              <input
                id="reg-email"
                name="email"
                type="email"
                required
                placeholder="you@company.com"
                className="w-full bg-white/[0.04] border border-white/10 px-3 sm:px-4 py-3 sm:py-3.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#D4A017]/50 focus:bg-white/[0.06] transition-all"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
            <div>
              <label
                htmlFor="reg-company"
                className="block text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-white/45 mb-1.5 sm:mb-2"
              >
                Company
              </label>
              <input
                id="reg-company"
                name="company"
                type="text"
                placeholder="Where you work or what you're building"
                className="w-full bg-white/[0.04] border border-white/10 px-3 sm:px-4 py-3 sm:py-3.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#D4A017]/50 focus:bg-white/[0.06] transition-all"
              />
            </div>
            <div>
              <label
                htmlFor="reg-role"
                className="block text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-white/45 mb-1.5 sm:mb-2"
              >
                Role
              </label>
              <input
                id="reg-role"
                name="role"
                type="text"
                placeholder="Builder, Designer, Founder…"
                className="w-full bg-white/[0.04] border border-white/10 px-3 sm:px-4 py-3 sm:py-3.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#D4A017]/50 focus:bg-white/[0.06] transition-all"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="reg-building"
              className="block text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-white/45 mb-1.5 sm:mb-2"
            >
              What are you hacking? Why this hackathon?
            </label>
            <textarea
              id="reg-building"
              name="whatBuilding"
              rows={3}
              placeholder="Tell us about your project, your thesis, or what you're hoping to build in 24 hours…"
              className="w-full bg-white/[0.04] border border-white/10 px-3 sm:px-4 py-3 sm:py-3.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#D4A017]/50 focus:bg-white/[0.06] transition-all resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#D4A017] text-[#0a0a0a] py-3.5 sm:py-4 text-xs sm:text-sm font-semibold tracking-[0.15em] uppercase transition-all hover:bg-[#e8b520] hover:shadow-[0_0_40px_rgba(212,160,23,0.3)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 active:scale-[0.99]"
          >
            {isSubmitting ? (
              <>
                <svg
                  className="animate-spin w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <title>Loading</title>
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Registering…
              </>
            ) : (
              <>
                Initiate launch sequence
                <svg
                  className="w-4 h-4"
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
              </>
            )}
          </button>
        </form>

        {registrationCount !== undefined && registrationCount > 0 && (
          <div className="text-center mt-6 sm:mt-8">
            <span className="text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-white/30">
              {registrationCount}{" "}
              {registrationCount === 1 ? "builder" : "builders"} registered
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
