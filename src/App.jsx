import { useEffect } from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import Education from "./components/Education";
import Certificates from "./components/Certificates";
import AboutSection from "./components/AboutSection";
import Expericence from "./components/Expericence";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import AOS from "aos";
import "aos/dist/aos.css";
import "./components/App.css";

const App = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      offset: 100,
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#0F172A] text-white">
      <Header />
      <HeroSection />
      <Education />
      <Certificates />
      <AboutSection />
      <Expericence />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;
