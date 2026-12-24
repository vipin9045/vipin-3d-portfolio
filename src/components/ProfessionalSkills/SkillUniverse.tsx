
import type { CSSProperties } from "react";
import SkillOrb from "./SkillOrb";
import SkillDetails from "./SkillDetails";
import { skillColors } from "./SkillBackground";

export const skillCategories = [
  {
    id: "analytics",
    title: "Data Analytics",
    color: "#00ffa0",
    skills: [
      "Microsoft Excel",
      "SQL",
      "Power BI",
      "Python",
      "Pandas",
    ],
  },
  {
    id: "development",
    title: "Software Development",
    color: "#0080ff",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "MySQL",
    ],
  },
  {
    id: "professional",
    title: "Professional & Leadership Skills",
    color: "#00ffa0",
    skills: [
      "Analytical Thinking",
      "Problem Solving",
      "Team Management",
      "Root Cause Analysis",
    ],
  },
  {
    id: "tools",
    title: "Developer Tools",
    color: "#0080ff",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
    ],
  },
];

const skillLogos: Record<string, string> = {
  "Microsoft Excel": "excel",
  "SQL": "sql",
  "Power BI": "powerbi",
  "Python": "python",
  "Pandas": "pandas",
  "HTML": "html",
  "CSS": "css",
  "JavaScript": "javascript",
  "React.js": "react",
  "Node.js": "nodejs",
  "Express.js": "express",
  "MongoDB": "mongodb",
  "MySQL": "mysql",
  "Analytical Thinking": "analytical",
  "Problem Solving": "problem",
  "Team Management": "team",
  "Root Cause Analysis": "rca",
  "Git": "git",
  "GitHub": "github",
  "VS Code": "vscode",
  "Postman": "postman",
};

type SkillUniverseProps = {
  selectedSkill: string | null;
  onSkillSelect: (
    name: string,
    color: string
  ) => void;
  onClose: () => void;
};

function SkillUniverse({
  selectedSkill,
  onSkillSelect,
  onClose,
}: SkillUniverseProps) {

  return (
    <div className="skill-universe-grid">

      {skillCategories.map((category) => (

        <section
          key={category.id}
          className={`skill-category ${category.id}`}
        >

          <h2 style={{ color: category.color }}>
            {category.title}
          </h2>

          <div className="skill-category-orbs">

            {category.skills.map((skill) => {

              const isSelected =
                selectedSkill === skill;

              const brandColor =
                skillColors[skill] || category.color;

              return (
                <div
                  key={skill}
                  className={`skill-orb-wrapper ${
                    isSelected ? "selected" : ""
                  }`}
                  style={{
                    "--brand-color": brandColor,
                  } as CSSProperties}
                >

                  <SkillOrb
                    name={skill}
                    color={
                      isSelected
                        ? brandColor
                        : category.color
                    }
                    logo={
                      skillLogos[skill]
                        ? `/skills/${skillLogos[skill]}.svg`
                        : undefined
                    }
                    onClick={() =>
                      onSkillSelect(skill, brandColor)
                    }
                  />

                </div>
              );
            })}

          </div>

          {selectedSkill &&
            category.skills.includes(selectedSkill) && (

              <SkillDetails
                key={selectedSkill}
                name={selectedSkill}
                onClose={onClose}
              />

            )}

        </section>

      ))}

    </div>
  );
}

export default SkillUniverse;
