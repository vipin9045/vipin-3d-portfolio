import type { CSSProperties } from "react";
import { skillColors } from "./SkillBackground";
import "./SkillSidePanels.css";

type SkillSidePanelsProps = {
  analyticsSkill: string | null;
  developerSkill: string | null;
};

const analyticsContent: Record<string, string[]> = {
  "Microsoft Excel": [
    "=SUM(B2:B10)",
    "=AVERAGE(C2:C10)",
    '=COUNTIF(D:D,"Delivered")',
    "=XLOOKUP(A2,B:B,C:C)",
  ],

  SQL: [
    "SELECT hub, COUNT(*)",
    "FROM shipments",
    "GROUP BY hub",
    "ORDER BY hub;",
  ],

  "Power BI": [
    "KPI Dashboard",
    "Delivery Performance",
    "Business Intelligence",
    "DAX Measures",
  ],

  Python: [
    "import pandas as pd",
    "df = pd.read_csv('data.csv')",
    "df.describe()",
    "df.head()",
  ],

  Pandas: [
    "pd.DataFrame(data)",
    "df.drop_duplicates()",
    "df.groupby('Hub')",
    "df.fillna(0)",
  ],
};

const developerContent: Record<string, string[]> = {
  HTML: [
    "<main>",
    "  <section>",
    "    <h1>Portfolio</h1>",
    "  </section>",
    "</main>",
  ],

  CSS: [
    ".portfolio {",
    "  display: grid;",
    "  perspective: 1200px;",
    "  animation: float 4s;",
    "}",
  ],

  JavaScript: [
    "const data = [];",
    "async function load() {",
    "  await fetch('/api/data');",
    "}",
  ],

  "React.js": [
    "import { useState } from 'react';",
    "function Dashboard() {",
    "  return <Analytics />;",
    "}",
  ],

  "Node.js": [
    "const http = require('http');",
    "const port = 3000;",
    "server.listen(port);",
  ],

  "Express.js": [
    "const app = express();",
    "app.use(express.json());",
    "app.get('/api', handler);",
  ],

  MongoDB: ["db.orders.find({", "  status: 'Delivered'", "});"],

  MySQL: ["SELECT * FROM orders", "WHERE status = 'Delivered';"],

  Git: [
    "git status",
    "git add src/",
    "git commit -m 'Update'",
    "git push origin development",
  ],

  GitHub: ["Repository", "  main", "  development", "  Commit History"],

  "VS Code": ["src/", "  components/", "  Pages/", "  App.tsx", "  main.tsx"],

  Postman: [
    "GET /api/orders",
    "POST /api/users",
    "Status: 200 OK",
    "Content-Type: application/json",
  ],
};

function SkillSidePanels({
  analyticsSkill,
  developerSkill,
}: SkillSidePanelsProps) {
  const leftColor = analyticsSkill
    ? skillColors[analyticsSkill] || "#00ffa0"
    : "#00ffa0";

  const rightColor = developerSkill
    ? skillColors[developerSkill] || "#0080ff"
    : "#0080ff";

  const leftContent = (analyticsSkill
    ? analyticsContent[analyticsSkill]
    : undefined) ?? [
    "Data Collection",
    "Data Cleaning",
    "Data Analysis",
    "Business Insights",
  ];

  const rightContent = (developerSkill
    ? developerContent[developerSkill]
    : undefined) ?? [
    "src/",
    "  components/",
    "  App.tsx",
    "  package.json",
    "npm run dev",
  ];

  return (
    <div className="skill-side-panels" aria-hidden="true">
      {/* LEFT ANALYTICS ENGINE */}

      <aside
        className="skill-engine analytics-engine"
        style={
          {
            "--engine-color": leftColor,
          } as CSSProperties
        }
      >
        <div className="engine-status">
          <span className="engine-status-dot" />
          ANALYTICS ENGINE
        </div>

        <h3>{analyticsSkill ?? "Data Intelligence"}</h3>

        <div className="engine-chart">
          {[35, 60, 45, 85, 65, 95, 75].map((height, index) => (
            <div
              key={index}
              className="engine-chart-bar"
              style={{
                height: `${height}%`,
                animationDelay: `${index * 0.25}s`,
              }}
            />
          ))}
        </div>

        <div key={analyticsSkill ?? "analytics"} className="engine-content">
          {leftContent.map((line, index) => (
            <div
              key={index}
              className="engine-code-line"
              style={{
                animationDelay: `${index * 0.3}s`,
              }}
            >
              {line}
            </div>
          ))}
        </div>

        <div className="engine-footer">DATA · ANALYSIS · INSIGHTS</div>
      </aside>

      {/* RIGHT CODE ENGINE */}

      <aside
        className="skill-engine code-engine"
        style={
          {
            "--engine-color": rightColor,
          } as CSSProperties
        }
      >
        <div className="engine-status">
          <span className="engine-status-dot" />
          CODE ENGINE
        </div>

        <h3>{developerSkill ?? "Development"}</h3>

        <div className="engine-code-symbol">{"</>"}</div>

        <div key={developerSkill ?? "development"} className="engine-content">
          {rightContent.map((line, index) => (
            <div
              key={index}
              className="engine-code-line"
              style={{
                animationDelay: `${index * 0.3}s`,
              }}
            >
              {line}
            </div>
          ))}

          <span className="engine-cursor">_</span>
        </div>

        <div className="engine-footer">CODE · BUILD · INNOVATE</div>
      </aside>
    </div>
  );
}

export default SkillSidePanels;
