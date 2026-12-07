import { CookieBanner } from "./components/CookieBanner";
import { BookingPopup } from "./components/BookingPopup";
import { Navigation } from "./components/Navigation";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { PriceSection } from "./components/PriceSection";
import { WorksSection } from "./components/WorksSection";
import { MapSection } from "./components/MapSection";
import { ReviewsSection } from "./components/ReviewsSection";
import { Footer } from "./components/Footer";

function App() {
  return (
    <div className="scroll-snap-y max-w-full bg-black text-white">
      <CookieBanner />
      <BookingPopup />
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <PriceSection />
        <WorksSection />
        <ReviewsSection />
        <MapSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
