import ExcelPanel from "./components/hero/ExcelPanel";
import "./App.css";
import BackgroundGrid from "./components/background/BackgroundGrid";
import Navbar from "./components/layout/Navbar";
import AnimatedName from "./components/hero/AnimatedName";
import PhotoAvatar from "./components/hero/PhotoAvatar";
import CodePanel from "./components/hero/CodePanel";
import JourneyButtons from "./components/hero/JourneyButtons";
import MatrixRain from "./components/background/MatrixRain";
function App() {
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

export default App;
