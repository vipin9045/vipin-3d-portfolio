import type { CSSProperties } from "react";
import { skillColors } from "./SkillBackground";
import "./SkillDetails.css";

type SkillInfo = {
  logo: string;
  description: string;
  tags: string[];
};

const skillDetails: Record<string, SkillInfo> = {
  "Microsoft Excel": {
    logo: "excel",
    description: "Data analysis, cleaning and operational reporting.",
    tags: ["XLOOKUP", "Pivot Tables", "MIS Reporting"],
  },

  SQL: {
    logo: "sql",
    description: "Querying and analyzing structured business data.",
    tags: ["Queries", "Joins", "Aggregation"],
  },

  "Power BI": {
    logo: "powerbi",
    description: "Transforming data into meaningful business insights.",
    tags: ["Dashboards", "DAX", "Visualization"],
  },

  Python: {
    logo: "python",
    description: "Data processing and workflow automation.",
    tags: ["Pandas", "Data Cleaning", "Automation"],
  },

  Pandas: {
    logo: "pandas",
    description: "Cleaning, transforming and analyzing structured datasets.",
    tags: ["DataFrames", "GroupBy", "Data Cleaning"],
  },

  HTML: {
    logo: "html",
    description: "Creating structured and accessible web pages.",
    tags: ["Semantic HTML", "Forms", "Accessibility"],
  },

  CSS: {
    logo: "css",
    description: "Designing responsive and visually engaging interfaces.",
    tags: ["Responsive UI", "Animations", "Flexbox"],
  },

  JavaScript: {
    logo: "javascript",
    description: "Developing dynamic and interactive web experiences.",
    tags: ["ES6+", "DOM", "REST APIs"],
  },

  "React.js": {
    logo: "react",
    description: "Building responsive, component-based web applications.",
    tags: ["Components", "Hooks", "State Management"],
  },

  "Node.js": {
    logo: "nodejs",
    description: "Developing server-side applications and services.",
    tags: ["Backend", "REST APIs", "JavaScript"],
  },

  "Express.js": {
    logo: "express",
    description: "Building efficient backend APIs and application routes.",
    tags: ["Routing", "Middleware", "REST APIs"],
  },

  MongoDB: {
    logo: "mongodb",
    description: "Managing flexible document-based application data.",
    tags: ["CRUD", "Documents", "Aggregation"],
  },

  MySQL: {
    logo: "mysql",
    description: "Managing and retrieving relational database information.",
    tags: ["SQL Queries", "Relationships", "CRUD"],
  },

  "Analytical Thinking": {
    logo: "analytical",
    description: "Turning information into evidence-based business decisions.",
    tags: ["Data Insights", "Decision Making", "Analysis"],
  },

  "Problem Solving": {
    logo: "problem",
    description: "Identifying challenges and developing practical solutions.",
    tags: ["Issue Resolution", "Process Improvement"],
  },

  "Team Management": {
    logo: "team",
    description: "Coordinating teams and improving operational performance.",
    tags: ["Leadership", "Manpower Planning", "Team Coordination"],
  },

  "Root Cause Analysis": {
    logo: "rca",
    description: "Identifying underlying issues and preventing recurrence.",
    tags: ["5 Whys", "Issue Analysis", "Corrective Actions"],
  },

  Git: {
    logo: "git",
    description: "Tracking and managing source code changes.",
    tags: ["Version Control", "Branches", "Commits"],
  },

  GitHub: {
    logo: "github",
    description: "Managing repositories and collaborative development.",
    tags: ["Repositories", "Collaboration", "Deployment"],
  },

  "VS Code": {
    logo: "vscode",
    description: "Developing and debugging modern software projects.",
    tags: ["Development", "Debugging", "Terminal"],
  },

  Postman: {
    logo: "postman",
    description: "Testing APIs and validating application responses.",
    tags: ["API Testing", "REST", "Response Validation"],
  },
};

type SkillDetailsProps = {
  name: string;
  onClose: () => void;
};

function SkillDetails({ name, onClose }: SkillDetailsProps) {
  const details = skillDetails[name];

  if (!details) return null;

  const color = skillColors[name] || "#00ffa0";

  return (
    <article
      key={name}
      className="minimal-skill-card"
      style={
        {
          "--detail-color": color,
        } as CSSProperties
      }
    >
      <button
        type="button"
        className="minimal-skill-close"
        onClick={onClose}
        aria-label="Close skill information"
      >
        ×
      </button>

      <div className="minimal-skill-header">
        <img src={`/skills/${details.logo}.svg`} alt="" />

        <h2>{name}</h2>
      </div>

      <p>{details.description}</p>

      <div className="minimal-skill-tags">
        {details.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </article>
  );
}

export default SkillDetails;
