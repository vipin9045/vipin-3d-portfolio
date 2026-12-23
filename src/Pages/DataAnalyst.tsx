import Experience from "../components/Experience/Experience";
import AnalystSkills from "../components/AnalystSkills/AnalystSkills";
import GridFloor from "../components/GridFloor/GridFloor";
import DonutChart from "../components/DonutChart/DonutChart";
import AnalystChart from "../components/AnalystChart/AnalystChart";
import AnalystRain from "../components/AnalystRain/AnalystRain";

import { Link } from "react-router-dom";
import "./DataAnalyst.css";

function DataAnalyst() {
  return (
    <main className="analyst-page">
      <AnalystRain />
      <GridFloor />
      <header className="analyst-navbar">
        <Link to="/" className="analyst-logo">
          VK<span>.</span>
        </Link>

        <Link to="/" className="back-home">
          ← Back to Home
        </Link>
      </header>
      <AnalystChart />
      <DonutChart />

      <section className="analyst-hero">
        <span className="analyst-label">MY PROFESSIONAL EXPERIENCE</span>

        <h1>
          DATA <span>ANALYST</span>
        </h1>

        <p>Turning operational data into actionable insights.</p>

        <AnalystSkills />
      </section>

        <Experience />
    </main>
  );
}

export default DataAnalyst;
