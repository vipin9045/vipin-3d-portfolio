import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
const Projects = lazy(() => import("./Pages/Projects"));
import "./App.css";

import BackgroundGrid from "./components/background/BackgroundGrid";
import Navbar from "./components/layout/Navbar";
import AnimatedName from "./components/hero/AnimatedName";
import ExcelPanel from "./components/hero/ExcelPanel";
import PhotoAvatar from "./components/hero/PhotoAvatar";
import CodePanel from "./components/hero/CodePanel";
import JourneyButtons from "./components/hero/JourneyButtons";
import MatrixRain from "./components/background/MatrixRain";

const DataAnalyst = lazy(() => import("./Pages/DataAnalyst"));
const SoftwareEngineer = lazy(() => import("./Pages/SoftwareEngineer"));
const ProfessionalSkills = lazy(() => import("./Pages/ProfessionalSkills"));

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
    <Suspense fallback={
      <div role="status" style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#050b14",
        color: "#00dda1"
      }}>
        Loading experience...
      </div>
    }>
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/data-analyst" element={<DataAnalyst />} />

      <Route path="/professional-skills" element={<ProfessionalSkills />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/software-engineer" element={<SoftwareEngineer />} />
    </Routes>
    </Suspense>
  );
}
export default App;
