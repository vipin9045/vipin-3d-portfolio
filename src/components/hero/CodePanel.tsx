import { useState, useEffect } from "react";
import "./CodePanel.css";

const code = `import React from "react";

function Portfolio() {
  return (
    <main>
      <About />
      <Skills />
      <Projects />
      <Contact />
    </main>
  );
}

export default Portfolio;`;

function CodePanel() {
  const [typedCode, setTypedCode] = useState("");

  useEffect(() => {
    let index = 0;

    const timer = setInterval(() => {
      index++;

      if (index <= code.length) {
        setTypedCode(code.slice(0, index));
      } else if (index > code.length + 60) {
        index = 0;
        setTypedCode("");
      }
    }, 45);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="code-container">
      <div className="code-panel">

        <div className="code-header">
          <span className="dot red"></span>
          <span className="dot yellow"></span>
          <span className="dot green"></span>

          <span className="code-title">
            portfolio/
          </span>
        </div>

        <div className="code-body">

          <div className="code-sidebar">
            <div>📂 src/</div>
            <div>📁 components/</div>
            <div>📁 pages/</div>
            <div>📁 utils/</div>
            <div>⚛ App.jsx</div>
            <div>⚛ main.jsx</div>
            <div>📄 package.json</div>
          </div>

          <div className="code-editor">
            {typedCode.split("\n").map((line, index) => (
              <div className="code-line" key={index}>
                <span className="line-number">
                  {index + 1}
                </span>

                <span>{line}</span>
              </div>
            ))}
          </div>

        </div>

        <div className="floating-code-icon">
          {"</>"}
        </div>

      </div>
    </div>
  );
}

export default CodePanel;