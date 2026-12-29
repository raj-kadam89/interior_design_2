import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MoodboardSection from "./components/MoodboardSection";
import PortfolioAndBeforeAfter from "./components/PortfolioAndBeforeAfter";
import CostEstimator from "./components/CostEstimator";
import TeamSection from "./components/TeamSection";
import ConsultationSection from "./components/ConsultationSection";
import FaqAndReviews from "./components/FaqAndReviews";
import Footer from "./components/Footer";

export default function App() {
  const [lang, setLang] = useState("en");
  const [selectedStyle, setSelectedStyle] = useState("Japandi Calm");
  const [selectedArchitect, setSelectedArchitect] = useState(
    "Any Principal Architect"
  );

  const scrollToConsult = () => {
    const el = document.getElementById("consultation");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleChooseStyle = (styleName) => {
    setSelectedStyle(styleName);
    scrollToConsult();
  };

  const handleSelectArchitect = (archName) => {
    setSelectedArchitect(archName);
    scrollToConsult();
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#231A15]">
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === "en" ? "hi" : "en"))}
      />
      <main>
        <Hero lang={lang} />
        <MoodboardSection
          selectedStyle={selectedStyle}
          onChooseStyle={handleChooseStyle}
        />
        <PortfolioAndBeforeAfter />
        <CostEstimator selectedStyle={selectedStyle} />
        <TeamSection
          selectedArchitect={selectedArchitect}
          onSelectArchitect={handleSelectArchitect}
        />
        <ConsultationSection
          lang={lang}
          selectedStyle={selectedStyle}
          selectedArchitect={selectedArchitect}
          onChangeArchitect={setSelectedArchitect}
        />
        <FaqAndReviews />
      </main>
      <Footer />
    </div>
  );
}
