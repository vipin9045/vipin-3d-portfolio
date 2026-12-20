import { useEffect, useRef } from "react";
import "./MatrixRain.css";

function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    // Data Analyst symbols
    const dataSymbols = [
      "0", "1", "2", "3", "4", "5",
      "6", "7", "8", "9", "%", "Σ"
    ];

    const dataKeywords = [
      "SQL", "KPI", "CSV", "SUM",
      "AVG", "MAX", "MIN", "Pivot",
      "Excel", "12.5%", "98.2%",
      "RCA", "COUNT", "DATA"
    ];

    // Software Engineer symbols
    const codeSymbols = [
      "0", "1", "{", "}", "<", ">",
      "/", "=", ";", "(", ")", "$"
    ];

    const codeKeywords = [
      "React", "JS", "HTML", "CSS",
      "const", "function", "return",
      "</>", "Python", "API",
      "Node", "Git", "npm"
    ];

    let width = 0;
    let height = 0;
    let animationId = 0;
    let lastTime = 0;

    const streams: {
      x: number;
      y: number;
      speed: number;
      length: number;
      keyword: string;
      characters: string[];
    }[] = [];

    const randomItem = (items: string[]) =>
      items[Math.floor(Math.random() * items.length)];

    function resizeCanvas() {
      if (!canvas || !ctx) return;

      width = canvas.clientWidth;
      height = canvas.clientHeight;

      const dpr = Math.min(window.devicePixelRatio, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      streams.length = 0;

      const spacing = width < 768 ? 20 : 22;

      for (let x = 10; x < width; x += spacing) {
        const isLeft = x < width / 2;

        const symbols = isLeft
          ? dataSymbols
          : codeSymbols;

        const keywords = isLeft
          ? dataKeywords
          : codeKeywords;

        const length = Math.floor(Math.random() * 22) + 14;

        streams.push({
          x,
          y: Math.random() * height,
          speed: 35 + Math.random() * 65,
          length,
          keyword: randomItem(keywords),
          characters: Array.from(
            { length },
            () => randomItem(symbols)
          ),
        });
      }
    }

    function draw(delta: number) {
      if (!ctx) return;

      ctx.clearRect(0, 0, width, height);

      const fontSize = width < 768 ? 10 : 13;

      streams.forEach((stream, index) => {
        const isLeft = stream.x < width / 2;

        const color = isLeft
          ? "#00ff99"
          : "#009dff";

        const symbols = isLeft
          ? dataSymbols
          : codeSymbols;

        const centerDistance =
          Math.abs(stream.x - width / 2) / (width / 2);

        const brightness = Math.min(
          1,
          centerDistance * 2.5
        );

        ctx.font = `${fontSize}px monospace`;
        ctx.textAlign = "center";

        for (let i = 0; i < stream.length; i++) {
          const y = stream.y - i * fontSize;

          if (y < 0 || y > height) continue;

          const fade = 1 - i / stream.length;

          ctx.globalAlpha = fade * brightness * 0.85;

          ctx.fillStyle = i === 0
            ? isLeft
              ? "#aaffdd"
              : "#99ddff"
            : color;

          ctx.shadowColor = color;
          ctx.shadowBlur = i === 0 ? 14 : 3;

          ctx.fillText(
            stream.characters[i],
            stream.x,
            y
          );

          if (Math.random() < 0.015) {
            stream.characters[i] = randomItem(symbols);
          }
        }

        // Falling keywords
        if (index % 4 === 0) {
          ctx.font = `bold ${fontSize + 3}px monospace`;
          ctx.fillStyle = color;
          ctx.globalAlpha = brightness * 0.85;
          ctx.shadowBlur = 8;

          ctx.fillText(
            stream.keyword,
            stream.x,
            stream.y + 24
          );
        }

        stream.y += stream.speed * delta;

        if (stream.y - stream.length * fontSize > height) {
          stream.y = -Math.random() * 200;

          stream.keyword = randomItem(
            isLeft ? dataKeywords : codeKeywords
          );
        }
      });

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
    }

    function animate(time: number) {
      const delta = Math.min((time - lastTime) / 1000, 0.05);

      if (time - lastTime >= 33) {
        lastTime = time;
        draw(delta);
      }

      animationId = requestAnimationFrame(animate);
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    function initialize() {
      resizeCanvas();
      draw(0);
    }

    initialize();

    if (!reducedMotion.matches) {
      animationId = requestAnimationFrame(animate);
    }

    window.addEventListener("resize", initialize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", initialize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="matrix-rain"
      aria-hidden="true"
    />
  );
}

export default MatrixRain;