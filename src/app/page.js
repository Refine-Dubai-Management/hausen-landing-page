import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import AtAGlance from "@/components/AtAGlance";
import Experience from "@/components/Experience";
import Portfolio from "@/components/Portfolio";
import Approach from "@/components/Approach";
import VisionMission from "@/components/VisionMission";
import Principles from "@/components/Principles";
import Haus99 from "@/components/Haus99";
import Destination from "@/components/Destination";
import Contact from "@/components/Contact";
import EnquiryModal from "@/components/EnquiryModal";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import Loader from "@/components/Loader";
import HeroIntro from "@/components/HeroIntro";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        {/* Everything after the hero slides up over it (see HeroIntro). */}
        <div data-cover className="relative z-10 bg-ivory shadow-[0_-30px_60px_rgba(0,0,0,0.35)]">
          <About />
          <AtAGlance />
          <Portfolio />
          <Approach />
          <VisionMission />
          <Experience />
          <Principles />
          <Haus99 />
          <Destination />
          <Contact />
        </div>
      </main>
      <Footer />
      <EnquiryModal />
      <FloatingActions />
      <HeroIntro />
      <Loader />
    </>
  );
}
