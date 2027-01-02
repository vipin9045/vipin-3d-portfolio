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

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "flex-end" }}>
          <a className="back-home" href="/resumes/index.html#data-analyst" style={{ padding: "9px 12px", fontSize: 14 }}>
            Resume
          </a>
          <Link to="/" className="back-home" style={{ padding: "9px 12px", fontSize: 14 }}>
            ← Home
          </Link>
        </div>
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
