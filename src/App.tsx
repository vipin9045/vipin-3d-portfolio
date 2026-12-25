import { Routes, Route } from "react-router-dom";
import Projects from "./Pages/Projects";
import "./App.css";

import BackgroundGrid from "./components/background/BackgroundGrid";
import Navbar from "./components/layout/Navbar";
import AnimatedName from "./components/hero/AnimatedName";
import ExcelPanel from "./components/hero/ExcelPanel";
import PhotoAvatar from "./components/hero/PhotoAvatar";
import CodePanel from "./components/hero/CodePanel";
import JourneyButtons from "./components/hero/JourneyButtons";
import MatrixRain from "./components/background/MatrixRain";

import DataAnalyst from "./Pages/DataAnalyst";
import SoftwareEngineer from "./Pages/SoftwareEngineer";
import ProfessionalSkills from "./Pages/ProfessionalSkills";

// Home Page

function Home() {
  return (
    <>
      <BackgroundGrid />
      <Navbar />

      <main id="home" className="portfolio">
        <AnimatedName />
        <ExcelPanel />
        <PhotoAvatar />
        <CodePanel />
        <MatrixRain />
        <JourneyButtons />
      </main>
    </>
  );
}

// Application Routing

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/data-analyst" element={<DataAnalyst />} />

      <Route path="/professional-skills" element={<ProfessionalSkills />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/software-engineer" element={<SoftwareEngineer />} />
    </Routes>
  );
}
export default App;
