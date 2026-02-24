import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import Overview from "./components/Overview";
import Reviews from "./components/Reviews";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-white font-main">
      <Header />
      <Hero />
      <Features />
      <HowItWorks />
      <Overview />
      <Reviews />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;
