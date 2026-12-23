import { useState } from "react";
import {
  FaFileExcel,
  FaDatabase,
  FaPython,
  FaChartBar,
} from "react-icons/fa";

import "./AnalystSkills.css";

const skills = [
  {
    name: "Excel",
    icon: <FaFileExcel />,
    theme: "excel-skill",
    title: "Excel Data Analysis",
    description:
      "Organizing, cleaning and analyzing operational data to prepare performance reports.",
    topics: [
      "XLOOKUP",
      "VLOOKUP",
      "Pivot Tables",
      "SUMIF",
      "COUNTIF",
      "Data Cleaning",
      "MIS Reporting",
    ],
  },

  {
    name: "SQL",
    icon: <FaDatabase />,
    theme: "sql-skill",
    title: "SQL & Database Analysis",
    description:
      "Explore how database queries help filter records and summarize information.",
    topics: [
      "SELECT",
      "WHERE",
      "GROUP BY",
      "ORDER BY",
      "JOIN",
      "Aggregate Functions",
    ],
  },

  {
    name: "Power BI",
    icon: <FaChartBar />,
    theme: "powerbi-skill",
    title: "Business Intelligence",
    description:
      "Explore interactive dashboards, performance indicators and business trends.",
    topics: [
      "Dashboards",
      "KPI Tracking",
      "Power Query",
      "DAX",
      "Data Visualization",
    ],
  },

  {
    name: "Python",
    icon: <FaPython />,
    theme: "python-skill",
    title: "Python for Data Analysis",
    description:
      "Explore data processing, cleaning and analysis using Python libraries.",
    topics: [
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Data Cleaning",
      "Automation",
    ],
  },
];

function AnalystSkills() {
  const [activeSkill, setActiveSkill] =
    useState<number | null>(null);

  return (
    <div className="technical-skills">

      <div className="technical-skills-row">

        {skills.map((skill, index) => (
          <button
            key={skill.name}
            type="button"
            className={`technical-skill-card
              ${skill.theme}
              ${activeSkill === index ? "skill-active" : ""}
            `}
            aria-expanded={activeSkill === index}
            aria-controls="skill-details"
            onClick={() =>
              setActiveSkill(
                activeSkill === index ? null : index
              )
            }
          >
            <span className="technical-icon">
              {skill.icon}
            </span>

            <span className="technical-name">
              {skill.name}
            </span>

          </button>
        ))}

      </div>

      <div id="skill-details">
        {activeSkill !== null && (
          <div
            key={activeSkill}
            className={`skill-information
              ${skills[activeSkill].theme}`}
          >

            <button
              type="button"
              className="skill-close"
              aria-label="Close skill details"
              onClick={() => setActiveSkill(null)}
            >
              ×
            </button>

            <div className="skill-detail-icon">
              {skills[activeSkill].icon}
            </div>

            <h3>
              {skills[activeSkill].title}
            </h3>

            <p>
              {skills[activeSkill].description}
            </p>

            <div className="skill-topics">
              {skills[activeSkill].topics.map((topic) => (
                <span key={topic}>
                  {topic}
                </span>
              ))}
            </div>

          </div>
        )}
      </div>

    </div>
  );
}

export default AnalystSkills;