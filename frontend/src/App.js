import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import TeamSection from "./components/TeamSection";
import ServicesSection from "./components/ServicesSection";
import IndustriesSection from "./components/IndustriesSection";
import FAQSection from "./components/FAQSection";
import BlogSection from "./components/BlogSection";
import QuoteSection from "./components/QuoteSection";
import MapSection from "./components/MapSection";
import { Toaster } from "./components/ui/sonner";

const Home = () => {
  return (
    <div>
      <Header />
      <HeroSection />
      <AboutSection />
      <TeamSection />
      <ServicesSection />
      <IndustriesSection />
      <QuoteSection />
      <FAQSection />
      <BlogSection />
      <MapSection />
      <Footer />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
      <Toaster />
    </div>
  );
}

export default App;
