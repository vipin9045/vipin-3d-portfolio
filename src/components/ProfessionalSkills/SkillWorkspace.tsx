
import { useState } from "react";
import "./SkillWorkspace.css";

type WorkspaceProps = {
  name: string;
  example: string;
};

const records = [
  { hub: "Badaun", orders: 450, delivered: 420 },
  { hub: "Ujhani", orders: 320, delivered: 305 },
  { hub: "Bareilly", orders: 580, delivered: 550 },
  { hub: "Noida", orders: 620, delivered: 590 },
];

const workflows: Record<string, string[]> = {
  "Analytical Thinking": [
    "Collect Data",
    "Identify Patterns",
    "Generate Insights",
    "Make Decisions",
  ],
  "Problem Solving": [
    "Identify Problem",
    "Analyze Causes",
    "Implement Solution",
    "Measure Results",
  ],
  "Team Management": [
    "Daily Planning",
    "Task Allocation",
    "Performance Monitoring",
    "Team Feedback",
  ],
  "Root Cause Analysis": [
    "Delivery Failure",
    "Investigate Evidence",
    "Identify Root Cause",
    "Corrective Action",
  ],
  "React.js": [
    "App.tsx",
    "Dashboard Component",
    "State Management",
    "Render Interface",
  ],
  "Node.js": [
    "Client Request",
    "Node Server",
    "Process Data",
    "Send Response",
  ],
  "Express.js": [
    "HTTP Request",
    "Middleware",
    "API Route",
    "JSON Response",
  ],
  "Git": [
    "Working Directory",
    "Staging Area",
    "Commit",
    "Remote Branch",
  ],
  "GitHub": [
    "Repository",
    "Development Branch",
    "Pull Request",
    "Deployment",
  ],
};

const outputs: Record<string, string> = {
  "Python":
    "Dataset loaded successfully\nRows: 4\nColumns: 3\nTotal delivered: 1865",

  "Pandas":
    "Duplicates removed\nMissing values checked\nData aggregation completed",

  "JavaScript":
    "Orders filtered successfully\nDelivered records returned",

  "MongoDB":
    '[\n  { "hub": "Badaun",\n    "status": "Delivered" }\n]',

  "Postman":
    'HTTP 200 OK\nContent-Type: application/json\n\n{\n  "success": true,\n  "orders": []\n}',

  "VS Code":
    "Project loaded\nTypeScript compilation completed\nDevelopment server ready",
};

function SkillWorkspace({
  name,
  example,
}: WorkspaceProps) {

  const [executed, setExecuted] = useState(false);

  const [formula, setFormula] = useState("SUM");

  const values = records.map(
    (record) => record.delivered
  );

  const total = values.reduce(
    (sum, value) => sum + value, 0
  );

  const result =
    formula === "AVERAGE"
      ? total / values.length
      : formula === "MAX"
      ? Math.max(...values)
      : formula === "MIN"
      ? Math.min(...values)
      : formula === "COUNT"
      ? values.length
      : total;

  const isExcel = name === "Microsoft Excel";

  const isSQL =
    name === "SQL" || name === "MySQL";

  const isDashboard = name === "Power BI";

  const isWeb =
    name === "HTML" || name === "CSS";

  return (
    <div className="skill-workspace">

      <div className="workspace-toolbar">

        <div className="workspace-window-dots">
          <span />
          <span />
          <span />
        </div>

        <span>{name} Workspace</span>

        <span className="workspace-live">
          DEMO
        </span>

      </div>

      <div className="workspace-body">

        {/* EXCEL WORKSPACE */}

        {isExcel && (
          <>
            <div className="workspace-formula">

              <span>fx</span>

              <select
                value={formula}
                onChange={(event) =>
                  setFormula(event.target.value)
                }
              >
                <option>SUM</option>
                <option>AVERAGE</option>
                <option>MAX</option>
                <option>MIN</option>
                <option>COUNT</option>
              </select>

              <code>
                ={formula}(C2:C5)
              </code>

            </div>

            <table className="workspace-table">
              <thead>
                <tr>
                  <th>Hub</th>
                  <th>Orders</th>
                  <th>Delivered</th>
                </tr>
              </thead>

              <tbody>
                {records.map((record) => (
                  <tr key={record.hub}>
                    <td>{record.hub}</td>
                    <td>{record.orders}</td>
                    <td>{record.delivered}</td>
                  </tr>
                ))}

                <tr className="workspace-result-row">
                  <td colSpan={2}>{formula}</td>
                  <td>{result}</td>
                </tr>
              </tbody>
            </table>
          </>
        )}

        {/* POWER BI DASHBOARD */}

        {isDashboard && (
          <>
            <div className="workspace-kpis">

              <div>
                <small>Total Orders</small>
                <strong>1,970</strong>
              </div>

              <div>
                <small>Delivered</small>
                <strong>1,865</strong>
              </div>

              <div>
                <small>Delivery Rate</small>
                <strong>94.7%</strong>
              </div>

            </div>

            <div className="workspace-chart">

              {records.map((record) => (
                <div
                  key={record.hub}
                  className="workspace-chart-column"
                >
                  <strong>{record.delivered}</strong>

                  <div
                    className="workspace-chart-bar"
                    style={{
                      height:
                        `${record.delivered / 6}px`,
                    }}
                  />

                  <small>{record.hub}</small>
                </div>
              ))}

            </div>
          </>
        )}

        {/* SQL QUERY WORKSPACE */}

        {isSQL && (
          <>
            <pre className="workspace-code">
              {example}
            </pre>

            <button
              className="workspace-run"
              onClick={() => setExecuted(true)}
            >
              ▶ Show Query Result
            </button>

            {executed && (
              <table className="workspace-table">
                <thead>
                  <tr>
                    <th>Hub</th>
                    <th>Orders</th>
                  </tr>
                </thead>

                <tbody>
                  {records.map((record) => (
                    <tr key={record.hub}>
                      <td>{record.hub}</td>
                      <td>{record.orders}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </>
        )}

        {/* WORKFLOW VISUALIZATION */}

        {workflows[name] && (
          <div className="workspace-flow">

            {workflows[name].map((step, index) => (
              <div key={step}>

                <div
                  className="workspace-flow-node"
                  style={{
                    animationDelay:
                      `${index * 0.15}s`,
                  }}
                >
                  <span>0{index + 1}</span>
                  {step}
                </div>

                {index <
                  workflows[name].length - 1 && (
                    <div className="workspace-arrow">
                      ↓
                    </div>
                  )}

              </div>
            ))}

          </div>
        )}

        {/* HTML AND CSS PREVIEW */}

        {isWeb && (
          <>
            <pre className="workspace-code">
              {example}
            </pre>

            <div className="workspace-web-preview">
              <small>LIVE UI PREVIEW</small>

              <h3>Professional Portfolio</h3>

              <p>Design. Develop. Innovate.</p>

              <button
                className="workspace-run"
                onClick={() =>
                  setExecuted(!executed)
                }
              >
                {executed
                  ? "Preview Active"
                  : "Explore Preview"}
              </button>
            </div>
          </>
        )}

        {/* CODE AND API DEMONSTRATIONS */}

        {outputs[name] && (
          <>
            <pre className="workspace-code">
              {example}
            </pre>

            <button
              className="workspace-run"
              onClick={() =>
                setExecuted(!executed)
              }
            >
              {executed
                ? "Clear Output"
                : "▶ Show Demo Output"}
            </button>

            {executed && (
              <div className="workspace-output">
                <small>SIMULATED OUTPUT</small>
                <pre>{outputs[name]}</pre>
              </div>
            )}
          </>
        )}

      </div>

      <div className="workspace-footer">
        Illustrative Practical Demonstration
      </div>

    </div>
  );
}

export default SkillWorkspace;
