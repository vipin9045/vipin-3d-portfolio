import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { createPortal } from "react-dom";

import PageTransition from "../transitions/PageTransition";
import "./JourneyButtons.css";

function JourneyButtons() {
  const navigate = useNavigate();

  const [transition, setTransition] = useState<"analyst" | "engineer" | null>(
    null,
  );

  const handleTransitionComplete = useCallback(() => {
    if (transition === "analyst") {
      navigate("/data-analyst");
    } else if (transition === "engineer") {
      navigate("/software-engineer");
    }
  }, [transition, navigate]);

  return (
    <>
      <div className="journey-container">
        <h2 className="journey-heading">EXPLORE MY JOURNEY</h2>

        <div className="journey-buttons">
          <button
            type="button"
            className="journey-btn analyst-btn"
            disabled={transition !== null}
            onClick={() => setTransition("analyst")}
          >
            Data Analyst
            <span className="journey-arrow">→</span>
          </button>

          <button
            type="button"
            className="journey-btn engineer-btn"
            disabled={transition !== null}
            onClick={() => setTransition("engineer")}
          >
            Software Engineer
            <span className="journey-arrow">→</span>
          </button>
        </div>
      </div>

      {transition &&
        createPortal(
          <PageTransition
            type={transition}
            onComplete={handleTransitionComplete}
          />,
          document.body,
        )}
    </>
  );
}

export default JourneyButtons;
