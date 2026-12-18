import "./BackgroundGrid.css";

function BackgroundGrid() {
  return (
    <div className="background-container" aria-hidden="true">
      <div className="animated-grid"></div>
      <div className="green-glow"></div>
      <div className="blue-glow"></div>
    </div>
  );
}

export default BackgroundGrid;