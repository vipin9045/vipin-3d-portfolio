import { Link } from "react-router-dom";
import "./DataAnalyst.css";

function DataAnalyst() {
  return (
    <main className="analyst-page">
      <header className="analyst-navbar">
        <Link to="/" className="analyst-logo">
          VK<span>.</span>
        </Link>

        <Link to="/" className="back-home">
          ← Back to Home
        </Link>
      </header>

      <section className="analyst-hero">
        <span className="analyst-label">MY PROFESSIONAL EXPERIENCE</span>

        <h1>
          DATA <span>ANALYST</span>
        </h1>

        <p>Turning operational data into actionable insights.</p>

        <div className="analyst-skills">
          <span>Excel</span>
          <span>SQL</span>
          <span>Power BI</span>
          <span>Python</span>
        </div>
      </section>

      <section className="analyst-experience">
        <h2>My Experience</h2>

        <article className="experience-card">
          <h3>Flipkart</h3>

          <p>Team Leader | Last Mile Operations</p>

          <div className="analysis-topics">
            <span>Delivery Analysis</span>
            <span>Performance Tracking</span>
            <span>Root Cause Analysis</span>
            <span>Daily MIS Reporting</span>
          </div>
        </article>
      </section>
    </main>
  );
}

export default DataAnalyst;
