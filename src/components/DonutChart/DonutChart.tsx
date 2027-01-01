import "./DonutChart.css";

function DonutChart() {
  return (
    <div className="donut-container" aria-hidden="true">

      <div className="donut-glow" />

      <div className="donut-scene">
        <div className="donut-ring">

          {Array.from({ length: 18 }).map((_, index) => (
            <div
              key={index}
              className="donut-layer"
              style={{
                transform: `translateZ(${-index * 2}px)`,
                filter: `brightness(${1 - index * 0.035})`,
              }}
            />
          ))}

        </div>
      </div>

      <div className="donut-label donut-label-one">
        35%
      </div>

      <div className="donut-label donut-label-two">
        25%
      </div>

      <div className="donut-label donut-label-three">
        15%
      </div>

      <div className="donut-label donut-label-four">
        25%
      </div>

      <div className="donut-reflection" />

    </div>
  );
}

export default DonutChart;