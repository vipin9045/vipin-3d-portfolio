import { Link } from "react-router-dom";
import BackgroundGrid from "../components/background/BackgroundGrid";
import MatrixRain from "../components/background/MatrixRain";
import "./Projects.css";

function Projects() {
  return (
    <div className="projects-page">
      <BackgroundGrid />
      <MatrixRain />

      <header className="projects-header">
        <Link to="/" className="logo">
          VK<span>.</span>
        </Link>

        <Link to="/" className="projects-back">
          Back to Home
        </Link>
      </header>

      <main className="projects-content">
        <div className="projects-intro">
          <h1>PROJECT UNIVERSE</h1>
          <h2>Explore. Build. Innovate.</h2>
          <p>Turning knowledge into practical solutions.</p>
        </div>
      </main>
    </div>
  );
}

export default Projects;
