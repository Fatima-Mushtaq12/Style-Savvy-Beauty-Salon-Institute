import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Promotions from "@/components/Promotions";
import Gallery from "@/components/Gallery";
import VideoPortfolio from "@/components/VideoPortfolio";
import Team from "@/components/Team";
import Testimonials from "@/components/Testimonials";
import Booking from "@/components/Booking";
import Contact from "@/components/Contact";

/**
 * Home — the single-page luxury narrative.
 * Section order is the emotional arc: intrigue → trust → desire → reassurance → action.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Promotions />
      <Gallery />
      <VideoPortfolio />
      <Team />
      <Testimonials />
      <Booking />
      <Contact />
    </>
  );
}
