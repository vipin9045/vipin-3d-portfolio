
import type { CSSProperties } from "react";
import "./SkillBackground.css";

export const skillColors: Record<string, string> = {
  "Microsoft Excel": "#21a366",
  "SQL": "#0078d4",
  "Power BI": "#f2c811",
  "Python": "#3776ab",
  "Pandas": "#7467ef",
  "HTML": "#e34f26",
  "CSS": "#1572b6",
  "JavaScript": "#f7df1e",
  "React.js": "#61dafb",
  "Node.js": "#83cd29",
  "Express.js": "#ffffff",
  "MongoDB": "#47a248",
  "MySQL": "#00758f",
  "Analytical Thinking": "#00ffa0",
  "Problem Solving": "#00ffa0",
  "Team Management": "#00ffa0",
  "Root Cause Analysis": "#00ffa0",
  "Git": "#f05032",
  "GitHub": "#d1d5db",
  "VS Code": "#007acc",
  "Postman": "#ff6c37",
};

const skillContent: Record<string, string[]> = {
  "Microsoft Excel": [
    "=SUM(B2:B10)",
    "=AVERAGE(C2:C20)",
    "=XLOOKUP(A2,B:B,C:C)",
    '=COUNTIF(D:D,"Delivered")',
    "=MAX(B2:B20)",
    "=MIN(C2:C20)",
    "=IFERROR(A2/B2,0)",
    "=SUMIF(A:A,E2,B:B)",
    "=TRIM(A2)",
    "=TODAY()",
    "=VLOOKUP(A2,B:D,3,FALSE)",
    "=COUNT(A2:A100)",
  ],

  "SQL": [
    "SELECT * FROM orders;",
    "GROUP BY hub_name",
    "ORDER BY revenue DESC",
    "COUNT(order_id)",
    "SUM(total_sales)",
    "INNER JOIN customers",
    "WHERE status = 'Delivered'",
    "HAVING COUNT(*) > 10",
  ],

  "Power BI": [
    "Total Revenue",
    "Delivery Performance",
    "KPI Dashboard",
    "Monthly Growth",
    "DAX Measures",
    "Data Visualization",
    "SUM(Sales[Amount])",
    "Business Intelligence",
  ],

  "Python": [
    "import pandas as pd",
    "import numpy as np",
    "df = pd.read_csv('sales.csv')",
    "df.head()",
    "df.describe()",
    "df.drop_duplicates()",
    "df.isnull().sum()",
    "df.groupby('Hub').sum()",
    "def analyze_data():",
    "df.to_excel('report.xlsx')",
  ],

  "Pandas": [
    "pd.DataFrame(data)",
    "df.head()",
    "df.info()",
    "df.fillna(0)",
    "df.groupby('Category')",
    "pd.merge(df1, df2)",
    "df.pivot_table()",
    "df.drop_duplicates()",
  ],

  "HTML": [
    "<html>",
    "<header>",
    "<main>",
    "<section>",
    "<article>",
    "<nav>",
    "<footer>",
    "<form>",
    "<button>",
    "</html>",
  ],

  "CSS": [
    "display: flex;",
    "display: grid;",
    "border-radius: 20px;",
    "transform: translateY(-10px);",
    "backdrop-filter: blur(20px);",
    "animation: float 4s infinite;",
    "transition: all 0.4s ease;",
    "@media (max-width: 768px)",
  ],

  "JavaScript": [
    "const data = [];",
    "async function fetchData()",
    "await response.json()",
    "array.map(item => item)",
    "document.querySelector()",
    "addEventListener('click')",
    "JSON.stringify(data)",
    "export default App;",
  ],

  "React.js": [
    "import React from 'react';",
    "useState()",
    "useEffect()",
    "useRef()",
    "<Dashboard />",
    "<Component />",
    "return <App />;",
    "export default Portfolio;",
  ],

  "Node.js": [
    "const http = require('http');",
    "npm install",
    "process.env.PORT",
    "server.listen(3000)",
    "require('fs')",
    "async function handler()",
    "module.exports = router;",
    "Node.js Runtime",
  ],

  "Express.js": [
    "const app = express();",
    "app.use(express.json());",
    "app.get('/api/data', handler)",
    "app.post('/api/users', handler)",
    "res.status(200).json(data)",
    "Middleware",
    "REST API",
    "app.listen(3000)",
  ],

  "MongoDB": [
    "db.orders.find()",
    "db.users.insertOne()",
    "db.orders.aggregate()",
    "{ status: 'Delivered' }",
    "db.users.updateOne()",
    "db.products.findOne()",
    "ObjectId()",
    "Document Database",
  ],

  "MySQL": [
    "CREATE TABLE orders",
    "SELECT * FROM users;",
    "PRIMARY KEY",
    "FOREIGN KEY",
    "INSERT INTO orders",
    "UPDATE customers",
    "LEFT JOIN products",
    "COMMIT;",
  ],

  "Analytical Thinking": [
    "Observe",
    "Collect Data",
    "Identify Patterns",
    "Compare Results",
    "Analyze Trends",
    "Generate Insights",
    "Evaluate Decisions",
    "Measure Impact",
  ],

  "Problem Solving": [
    "Identify Problem",
    "Analyze Causes",
    "Explore Solutions",
    "Evaluate Options",
    "Implement Solution",
    "Monitor Results",
    "Continuous Improvement",
    "Decision Making",
  ],

  "Team Management": [
    "Team Coordination",
    "Task Allocation",
    "Performance Tracking",
    "Communication",
    "Daily Planning",
    "Team Development",
    "Target Achievement",
    "Leadership",
  ],

  "Root Cause Analysis": [
    "Identify Issue",
    "Collect Evidence",
    "5 Whys Analysis",
    "Process Mapping",
    "Root Cause",
    "Corrective Action",
    "Preventive Action",
    "Monitor Improvement",
  ],

  "Git": [
    "git status",
    "git add",
    "git commit",
    "git branch",
    "git checkout",
    "git merge",
    "git pull",
    "git push",
  ],

  "GitHub": [
    "Repository",
    "Pull Request",
    "Commit History",
    "Development Branch",
    "Code Review",
    "GitHub Actions",
    "Version Control",
    "Deployment",
  ],

  "VS Code": [
    "src/",
    "components/",
    "App.tsx",
    "package.json",
    "Terminal",
    "Extensions",
    "Debug Console",
    "npm run dev",
  ],

  "Postman": [
    "GET /api/orders",
    "POST /api/users",
    "PUT /api/profile",
    "DELETE /api/items/1",
    "200 OK",
    "201 Created",
    "Authorization",
    "Content-Type: application/json",
  ],
};

const chartSkills = [
  "Power BI",
  "Pandas",
  "Analytical Thinking",
];

const networkSkills = [
  "Git",
  "GitHub",
  "Team Management",
  "Root Cause Analysis",
  "Problem Solving",
  "MongoDB",
  "SQL",
  "MySQL",
  "Node.js",
  "Express.js",
  "Postman",
];

type SkillBackgroundProps = {
  selectedSkill: string | null;
};

function SkillBackground({
  selectedSkill,
}: SkillBackgroundProps) {

  const color = selectedSkill
    ? skillColors[selectedSkill] || "#00ffa0"
    : "#00ffa0";

  const content = selectedSkill
    ? skillContent[selectedSkill] || []
    : [];

  return (
    <div
      className={`dynamic-skill-background ${
        selectedSkill ? "active" : ""
      }`}
      style={{
        "--background-color": color,
      } as CSSProperties}
      aria-hidden="true"
    >

      <div className="dynamic-skill-glow" />

      {selectedSkill && (
        <div
          key={selectedSkill}
          className="skill-background-scene"
        >

          <div
            className={`skill-background-grid ${
              selectedSkill === "Microsoft Excel"
                ? "spreadsheet-grid"
                : ""
            }`}
          />

          {content.map((line, index) => (
            <span
              key={line}
              className="skill-background-text"
              style={{
                left: `${4 + (index % 3) * 33}%`,
                top: `${8 + Math.floor(index / 3) * 24}%`,
                animationDelay: `${index * -1.3}s`,
                animationDuration: `${8 + index % 4}s`,
                color:
                  selectedSkill === "Python" &&
                  index % 2 === 1
                    ? "#ffd343"
                    : color,
              }}
            >
              {line}
            </span>
          ))}

          {chartSkills.includes(selectedSkill) && (
            <div className="skill-background-chart">
              {[35, 65, 48, 85, 58, 95, 72, 90]
                .map((height, index) => (
                  <div
                    key={index}
                    className="skill-background-bar"
                    style={{
                      height: `${height}%`,
                      animationDelay: `${index * 0.2}s`,
                    }}
                  />
                ))}
            </div>
          )}

          {networkSkills.includes(selectedSkill) && (
            <svg
              className="skill-background-network"
              viewBox="0 0 1000 600"
              preserveAspectRatio="xMidYMid meet"
            >
              {[
                [180, 130],
                [820, 130],
                [120, 350],
                [880, 350],
                [300, 520],
                [700, 520],
              ].map(([x, y], index) => (
                <g key={index}>
                  <line
                    x1="500"
                    y1="300"
                    x2={x}
                    y2={y}
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <circle
                    cx={x}
                    cy={y}
                    r="14"
                    fill="currentColor"
                  />
                </g>
              ))}

              <circle
                cx="500"
                cy="300"
                r="28"
                fill="currentColor"
              />
            </svg>
          )}

          {selectedSkill === "React.js" && (
            <div className="react-background-atom">
              <div className="react-orbit orbit-one" />
              <div className="react-orbit orbit-two" />
              <div className="react-orbit orbit-three" />
              <div className="react-atom-core" />
            </div>
          )}

        </div>
      )}

    </div>
  );
}

export default SkillBackground;
