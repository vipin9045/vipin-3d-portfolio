import "./AnalystChart.css";

const bars = [55, 85, 120, 145, 190, 225, 280];

const points = [
  [25, 240],
  [75, 205],
  [125, 170],
  [175, 185],
  [225, 120],
  [275, 85],
  [325, 30],
];

function AnalystChart() {
  return (
    <div className="analyst-chart" aria-hidden="true">

      <div className="chart-formula formula-one">
        =SUM(A2:A100)
      </div>

      <div className="chart-formula formula-two">
        =AVERAGE(B2:B100)
      </div>

      <svg
        viewBox="0 0 360 360"
        className="analyst-chart-svg"
      >
        <defs>
          <linearGradient
            id="analystBarGradient"
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop
              offset="0%"
              stopColor="#00ff99"
              stopOpacity="0.85"
            />

            <stop
              offset="50%"
              stopColor="#00c978"
              stopOpacity="0.45"
            />

            <stop
              offset="100%"
              stopColor="#003b25"
              stopOpacity="0.2"
            />
          </linearGradient>

          <filter
            id="analystLineGlow"
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
          >
            <feGaussianBlur
              stdDeviation="4"
              result="blur"
            />

            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 3D Bars */}

        {bars.map((height, index) => {
          const x = index * 50 + 9;
          const y = 330 - height;

          return (
            <g
              key={index}
              className="analyst-bar"
              style={{
                animationDelay: `${index * 0.15}s`,
              }}
            >
              {/* Front */}

              <rect
                x={x}
                y={y}
                width="32"
                height={height}
                fill="url(#analystBarGradient)"
                stroke="#00ff99"
                strokeWidth="1"
              />

              {/* Top */}

              <polygon
                points={`
                  ${x},${y}
                  ${x + 9},${y - 7}
                  ${x + 41},${y - 7}
                  ${x + 32},${y}
                `}
                fill="#75ffcf"
                opacity="0.8"
              />

              {/* Right Side */}

              <polygon
                points={`
                  ${x + 32},${y}
                  ${x + 41},${y - 7}
                  ${x + 41},323
                  ${x + 32},330
                `}
                fill="#00a86b"
                stroke="#00ff99"
                strokeWidth="0.6"
                opacity="0.6"
              />
            </g>
          );
        })}

        {/* Growth Line */}

        <polyline
          points={points
            .map(([x, y]) => `${x},${y}`)
            .join(" ")}
          fill="none"
          stroke="#7affd1"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#analystLineGlow)"
          className="analyst-growth-line"
        />

        {/* Glowing Points */}

        {points.map(([x, y], index) => (
          <circle
            key={index}
            cx={x}
            cy={y}
            r="5"
            fill="#ffffff"
            stroke="#00ff99"
            strokeWidth="3"
            filter="url(#analystLineGlow)"
            className="analyst-point"
            style={{
              animationDelay: `${index * 0.25}s`,
            }}
          />
        ))}

        {/* Arrow */}

        <polygon
          points="313,28 334,20 329,42"
          fill="#aaffdd"
          filter="url(#analystLineGlow)"
        />

        {/* Bottom Line */}

        <line
          x1="0"
          y1="330"
          x2="355"
          y2="330"
          stroke="#00ff99"
          strokeWidth="2"
        />
      </svg>

      <div className="analyst-chart-reflection" />

    </div>
  );
}

export default AnalystChart;