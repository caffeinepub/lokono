import { About } from "./components/About";
import { CaribbeanMap } from "./components/CaribbeanMap";
import { FeaturedStories } from "./components/FeaturedStories";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navigation } from "./components/Navigation";
import { Principles } from "./components/Principles";

export default function App() {
  return (
    <div className="min-h-screen bg-ocean-mid">
      <Navigation />
      <main>
        <Hero />
        <CaribbeanMap />
        <FeaturedStories />
        <Principles />
        <About />
      </main>
      <Footer />
    </div>
  );
}
