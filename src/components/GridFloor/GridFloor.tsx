import "./GridFloor.css";

function GridFloor() {
  return (
    <div className="floor-container" aria-hidden="true">

      <div className="floor-horizon" />

      <div className="floor-perspective">
        <div className="floor-grid">

          {Array.from({ length: 35 }).map((_, index) => (
            <span
              key={index}
              className="floor-particle"
              style={{
                left: `${(index * 37) % 100}%`,
                top: `${(index * 23) % 100}%`,
                animationDelay: `${index * -0.3}s`,
                animationDuration: `${3 + (index % 5)}s`,
              }}
            />
          ))}

        </div>
      </div>

      <div className="floor-green-glow" />

      <div className="floor-cyan-glow" />

    </div>
  );
}

export default GridFloor;