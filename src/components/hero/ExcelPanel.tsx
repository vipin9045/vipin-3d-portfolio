import { useEffect, useState } from "react";
import "./ExcelPanel.css";

const formulas = [
  "=SUM(B2:B8)",
  "=AVERAGE(B2:B8)",
  "=MAX(B2:B8)",
  "=MIN(B2:B8)",
  "=COUNT(B2:B8)",
];

const sales = [
  12500, 18200, 15750, 22400,
  19300, 16800, 14600,
];

function ExcelPanel() {
  const [formulaIndex, setFormulaIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setFormulaIndex((prev) =>
        (prev + 1) % formulas.length
      );
    }, 2500);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="excel-container">
      <div className="excel-panel">

        <div className="excel-header">
          <span className="excel-logo">X</span>
          <span>Excel</span>
          <span>↶　↷　⋯</span>
        </div>

        <div className="formula-bar">
          <span>B9</span>
          <span>fx</span>
          <span>{formulas[formulaIndex]}</span>
        </div>

        <div className="excel-content">
          <table>
            <thead>
              <tr>
                <th></th>
                <th>A</th>
                <th>B</th>
              </tr>
              <tr>
                <th>1</th>
                <th>Product</th>
                <th>Sales</th>
              </tr>
            </thead>

            <tbody>
              {sales.map((value, index) => (
                <tr key={index}>
                  <td>{index + 2}</td>
                  <td>{String.fromCharCode(65 + index)}</td>
                  <td>{value.toLocaleString("en-IN")}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="excel-chart">
            {sales.map((value, index) => (
              <div
                key={index}
                className="chart-bar"
                style={{
                  height: `${(value / 25000) * 100}%`,
                  animationDelay: `${index * 0.2}s`,
                }}
              />
            ))}
          </div>
        </div>

        <div className="floating-formula">
          {formulas[formulaIndex]}
        </div>

      </div>
    </div>
  );
}

export default ExcelPanel;