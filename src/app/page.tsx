import Image from "next/image";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { FulfillingLife } from "./components/FulfillingLife";
import { Specialties } from "./components/Specialities";
import { NotAlone } from "./components/NotAlone";
import { About } from "./components/About";
import { Faqs } from "./components/faqs";
import { ProfessionalBackground } from "./components/ProfessionalBackground";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";

export default function Home() {
  return (
  <div>
  <main className="w-full overflow-x-hidden">
  <Header />
  <HeroSection />
  <FulfillingLife />
  <NotAlone />
  <Specialties />
  <About />
  <Faqs />
  <ProfessionalBackground />
  <CTA />
  <Footer />
</main>

</div>
  );
}
