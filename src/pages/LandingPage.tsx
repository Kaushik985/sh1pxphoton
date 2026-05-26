import { About } from "@/components/sections/About";
import { Countdown } from "@/components/sections/Countdown";
import { FAQ } from "@/components/sections/FAQ";
import { Footer } from "@/components/sections/Footer";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { Nav } from "@/components/sections/Nav";
import { Prizes } from "@/components/sections/Prizes";
import { RegistrationForm } from "@/components/sections/RegistrationForm";
import { Schedule } from "@/components/sections/Schedule";
import { Sponsors } from "@/components/sections/Sponsors";
import { Tracks } from "@/components/sections/Tracks";
import { WhoSection } from "@/components/sections/WhoSection";

export function LandingPage() {
  return (
    <div className="bg-[#0a0a0a] min-h-screen text-white">
      <Nav />
      <main>
        <Hero />
        <Countdown />
        <About />
        <Tracks />
        <Schedule />
        <WhoSection />
        <Prizes />
        <Gallery />
        <FAQ />
        <Sponsors />
        <RegistrationForm />
      </main>
      <Footer />
    </div>
  );
}
