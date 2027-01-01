import { useEffect, useRef } from "react";
import "./AnalystRain.css";

const characters = "0123456789%Σ+-";

const keywords = [
  "EXCEL",
  "SQL",
  "DATA",
  "SUM",
  "COUNT",
  "AVERAGE",
  "XLOOKUP",
  "PIVOT",
  "KPI",
  "MIS",
  "RCA",
  "PYTHON",
  "POWER BI",
  "98.5%",
  "SELECT",
  "FILTER",
  "VLOOKUP",
];

function AnalystRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let width = 0;
    let height = 0;
    let fontSize = 14;

    let drops: number[] = [];
    let speeds: number[] = [];

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;

      const ratio = Math.min(window.devicePixelRatio, 2);

      canvas.width = width * ratio;
      canvas.height = height * ratio;

      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      fontSize = width < 768 ? 10 : 14;

      const columns = Math.ceil(width / (fontSize * 2));

      drops = Array.from(
        { length: columns },
        () => Math.random() * height
      );

      speeds = Array.from(
        { length: columns },
        () => 1 + Math.random() * 2.5
      );
    };

    resize();

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      drops.forEach((drop, index) => {
        const x = index * fontSize * 2;

        const isCenter =
          x > width * 0.28 && x < width * 0.72;

        const opacity = isCenter ? 0.14 : 0.55;

        for (let j = 0; j < 14; j++) {
          const y = drop - j * fontSize;

          const char =
            characters[
              Math.abs(index * 7 + j * 3 + Math.floor(drop / 40)) %
                characters.length
            ];

          ctx.font = `${fontSize}px monospace`;
          ctx.fillStyle = "#00ff99";

          ctx.globalAlpha =
            opacity * (1 - j / 14);

          ctx.fillText(char, x, y);
        }

        if (index % 7 === 0) {
          ctx.font = `bold ${fontSize}px monospace`;

          ctx.fillStyle = "#64ffda";
          ctx.globalAlpha = opacity;

          ctx.shadowColor = "#00ff99";
          ctx.shadowBlur = 8;

          ctx.fillText(
            keywords[index % keywords.length],
            x,
            drop + 20
          );

          ctx.shadowBlur = 0;
        }

        drops[index] += speeds[index];

        if (drop > height + 250) {
          drops[index] = -Math.random() * 300;
        }
      });

      ctx.globalAlpha = 1;
    };

    draw();

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const timer = reducedMotion
      ? undefined
      : window.setInterval(draw, 40);

    const handleResize = () => {
      resize();
      draw();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.clearInterval(timer);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="analyst-rain"
      aria-hidden="true"
    />
  );
}

export default AnalystRain;