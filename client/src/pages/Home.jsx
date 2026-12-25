import AboutSection from "../components/home/AboutSection";
import BodyMetrics from "../components/home/BodyMetrics";
import Contact from "../components/home/Contact";
import Facilities from "../components/home/Facilities";
import Gallery from "../components/home/Gallery";
import Hero from "../components/home/Hero";
import Programs from "../components/home/Programs";
import Trainers from "../components/home/Trainers";

export default function Home() {
  return (
    <main>
      <Hero />
      <AboutSection />
      <Programs />
      <BodyMetrics />
      <Trainers />
      <Facilities />
      <Gallery />
      <Contact />
    </main>
  );
}
