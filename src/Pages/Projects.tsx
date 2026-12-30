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
        <div className="project-gallery">
          <a
            href="/logistics-dashboard.html"
            className="logistics-project-card"
          >
            <img src="/yrl-truck-hero.jpg" alt="YRL Logistics Dashboard" />

            <div className="project-card-content">
              <span>DATA ANALYTICS PROJECT</span>
              <h2>Logistics Performance Dashboard</h2>
              <p>
                Interactive shipment analysis, hub performance, delivery KPIs
                and operational insights.
              </p>
              <div className="project-technologies">
                <span>React</span>
                <span>Three.js</span>
                <span>Recharts</span>
              </div>
              <strong>Explore Dashboard →</strong>
            </div>
          </a>
        </div>
      </main>
    </div>
  );
}

export default Projects;
