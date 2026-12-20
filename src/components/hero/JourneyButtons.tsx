import "./JourneyButtons.css";

function JourneyButtons() {
  return (
    <div className="journey-container">
      <h2 className="journey-heading">
        EXPLORE MY JOURNEY
        </h2>

      <div className="journey-buttons">
        <button type="button" className="journey-btn analyst-btn">
          Data Analyst
          <span className="journey-arrow">→</span>
        </button>

        <button type="button" className="journey-btn engineer-btn">
          Software Engineer
          <span className="journey-arrow">→</span>
        </button>
      </div>
    </div>
  );
}

export default JourneyButtons;
