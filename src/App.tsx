import "./App.css";
import BackgroundGrid from "./components/background/BackgroundGrid";
import Navbar from "./components/layout/Navbar";
import AnimatedName from "./components/hero/AnimatedName";

function App() {
  return (
    <>
      <BackgroundGrid />
      <Navbar />

      <main id="home" className="portfolio">
        <AnimatedName />

        <div className="avatar-space"></div>

        <p>Data Analyst & Software Engineer</p>
      </main>
    </>
  );
}

export default App;