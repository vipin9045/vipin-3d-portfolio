import { useState, useEffect } from "react";
import "./GrasTechLab.css";

const codeExamples = {
  Frontend: `import React from "react";

function JobPortal() {
  return (
    <div>
      <h1>Find Your Dream Job</h1>
      <button>Apply Now</button>
    </div>
  );
}

export default JobPortal;`,

  Backend: `import express from "express";

const app = express();

app.get("/api/jobs", (req, res) => {
  res.json({
    message: "Jobs fetched successfully"
  });
});

app.listen(5000);`,

  Database: `import mongoose from "mongoose";

const jobSchema = new mongoose.Schema({
  title: String,
  company: String,
  location: String
});

export default mongoose.model(
  "Job",
  jobSchema
);`,
};

type Technology = keyof typeof codeExamples;

function GrasTechLab() {
  const [active, setActive] = useState<Technology>("Frontend");

  const [typedCode, setTypedCode] = useState("");

  useEffect(() => {
    let index = 0;
    const code = codeExamples[active];

    const timer = setInterval(() => {
      index++;
      setTypedCode(code.slice(0, index));

      if (index >= code.length) {
        clearInterval(timer);
      }
    }, 35);

    return () => clearInterval(timer);
  }, [active]);

  return (
    <section className="grastech-lab">
      <div className="gras-header">
        <img
          src="/grastech/logo.png"
          alt="Grash Tech Logo"
          className="gras-logo"
        />

        <div>
          <h2>Grash Tech Pvt. Ltd.</h2>
          <p>Interactive Developer Lab</p>
        </div>
      </div>

      <div className="gras-workspace">
        <img
          src="/grastech/office.jpeg"
          alt="Vipin working at Grash Tech"
          className="gras-office"
        />

        <div className="gras-projector">
          <div className="gras-screen-header">
            <span>DEVELOPMENT ENVIRONMENT</span>
            <span className="gras-live">â— DEMO</span>
          </div>

          <pre>
            <code>{typedCode}</code>
            <span className="gras-cursor">|</span>
          </pre>
        </div>
      </div>

      <div className="gras-profile">
        <h2>Vipin Kumar Singh</h2>
        <p>Software Engineer Intern</p>
        <span>MERN Stack Development</span>
      </div>

      <div className="gras-controls">
        {(Object.keys(codeExamples) as Technology[]).map((technology) => (
          <button
            key={technology}
            className={
              active === technology ? "gras-button active" : "gras-button"
            }
            onClick={() => {
              if (active !== technology) {
                setTypedCode("");
                setActive(technology);
              }
            }}
          >
            {technology}
          </button>
        ))}
      </div>
    </section>
  );
}

export default GrasTechLab;
