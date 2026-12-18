import "./App.css";
import BackgroundGrid from "./components/background/BackgroundGrid";
import Navbar from "./components/layout/Navbar";

function App() {
  return (
    <>
      <BackgroundGrid />
      <Navbar />

      <main id="home" className="portfolio">
        <h1>Vipin Kumar Singh</h1>
        <p>Data Analyst & Software Engineer</p>
      </main>
    </>
  );
}

export default App;
