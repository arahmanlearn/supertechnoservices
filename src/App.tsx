import { Hero } from "./components/Hero";
import { HomeSlider } from "./components/Slider";
import { Services } from "./components/Services";
import { Gallery } from "./components/Gallery";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen">
      <Hero />
      <HomeSlider />
      <Services />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}