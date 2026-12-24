import { useState } from "react";
import { Link } from "react-router-dom";

import BackgroundGrid from "../components/background/BackgroundGrid";
import MatrixRain from "../components/background/MatrixRain";
import SkillUniverse from "../components/ProfessionalSkills/SkillUniverse";
import SkillBackground from "../components/ProfessionalSkills/SkillBackground";
import SkillSidePanels from "../components/ProfessionalSkills/SkillSidePanels";

import "./ProfessionalSkills.css";

type SelectedSkill = {
  name: string;
  color: string;
};

const analyticsSkills = [
  "Microsoft Excel",
  "SQL",
  "Power BI",
  "Python",
  "Pandas",
];

const developerSkills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "MySQL",
  "Git",
  "GitHub",
  "VS Code",
  "Postman",
];

function ProfessionalSkills() {
  const [selectedSkill, setSelectedSkill] = useState<SelectedSkill | null>(
    null,
  );

  const [analyticsSkill, setAnalyticsSkill] = useState<string | null>(null);

  const [developerSkill, setDeveloperSkill] = useState<string | null>(null);

  function handleSkillSelect(name: string, color: string) {
    if (selectedSkill?.name === name) {
      setSelectedSkill(null);
      return;
    }

    setSelectedSkill({ name, color });

    if (analyticsSkills.includes(name)) {
      setAnalyticsSkill(name);
    }

    if (developerSkills.includes(name)) {
      setDeveloperSkill(name);
    }
  }

  return (
    <div className="skills-page">
      <BackgroundGrid />

      <MatrixRain />

      <SkillBackground selectedSkill={selectedSkill?.name ?? null} />

      <SkillSidePanels
  analyticsSkill={analyticsSkill}
  developerSkill={developerSkill}
/>

      <header className="skills-header">
        <Link to="/" className="logo">
          VK<span>.</span>
        </Link>

        <Link to="/" className="skills-back">
          Back to Home
        </Link>
      </header>

      <main className="skills-content">
        <div className="skills-intro">
          <h1>PROFESSIONAL SKILLS</h1>

          <p className="skills-subtitle">Knowledge. Innovation. Leadership.</p>

          <p className="skills-description">
            Explore my technology and professional universe.
          </p>
        </div>

        <section className="skills-universe">
          <SkillUniverse
            selectedSkill={selectedSkill?.name ?? null}
            onSkillSelect={handleSkillSelect}
            onClose={() => setSelectedSkill(null)}
          />
        </section>
      </main>
    </div>
  );
}

export default ProfessionalSkills;
