import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import "./PageTransition.css";

type TransitionProps = {
  type: "analyst" | "engineer";
  onComplete: () => void;
};

const analystSymbols = [
  "1024", "98.2%", "SQL", "Σ",
  "DATA", "256", "EXCEL", "RCA",
  "2048", "CSV", "89%", "KPI",
];

const engineerSymbols = [
  "</>", "{}", "React", "JS",
  "0101", "Node", "Python", "=>",
  "1010", "const", "API", "TS",
];

function PageTransition({
  type,
  onComplete,
}: TransitionProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  const isAnalyst = type === "analyst";

  const symbols = isAnalyst
    ? analystSymbols
    : engineerSymbols;

  useLayoutEffect(() => {
    const overlay = overlayRef.current;

    if (!overlay) return;

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      const frame = requestAnimationFrame(onComplete);

      return () => cancelAnimationFrame(frame);
    }

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        onComplete,
      });

      // Background entry

      timeline.fromTo(
        overlay,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.25,
        }
      );

      // Energy expansion

      timeline.fromTo(
        ".transition-energy",
        {
          scale: 0,
          opacity: 0,
        },
        {
          scale: 2.5,
          opacity: 1,
          duration: 1.4,
          ease: "power3.out",
        },
        0
      );

      // Digital tunnel rings

      timeline.fromTo(
        ".tunnel-ring",
        {
          scale: 0.1,
          opacity: 0.8,
        },
        {
          scale: 6,
          opacity: 0,
          duration: 1.3,
          stagger: 0.12,
          ease: "power2.in",
        },
        0.1
      );

      // Digital particles

      timeline.fromTo(
        ".digital-particle",
        {
          opacity: 0,
          scale: 0.1,
          x: 0,
          y: 0,
          z: -500,
        },
        {
          opacity: 1,
          scale: 1.5,
          x: () =>
            gsap.utils.random(-55, 55) + "vw",
          y: () =>
            gsap.utils.random(-55, 55) + "vh",
          z: 200,
          duration: 1.2,
          stagger: 0.012,
          ease: "power2.in",
        },
        0.1
      );

      // Title entry

      timeline.fromTo(
        ".transition-title",
        {
          opacity: 0,
          scale: 0.4,
          filter: "blur(15px)",
        },
        {
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          duration: 0.65,
          ease: "power3.out",
        },
        0.5
      );

      // Final camera zoom

      timeline.to(
        ".transition-title",
        {
          scale: 2.5,
          opacity: 0,
          duration: 0.5,
          ease: "power3.in",
        },
        1.5
      );

      timeline.to(
        ".digital-particle, .tunnel-ring",
        {
          opacity: 0,
          duration: 0.3,
        },
        1.7
      );
    }, overlay);

    return () => ctx.revert();
  }, [onComplete, type]);

  return (
    <div
      ref={overlayRef}
      className={`page-transition ${type}`}
      aria-hidden="true"
    >
      <div className="transition-energy" />

      <div className="transition-grid" />

      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="tunnel-ring"
        />
      ))}

      <div className="particle-container">
        {Array.from({ length: 36 }).map((_, index) => (
          <span
            key={index}
            className="digital-particle"
          >
            {symbols[index % symbols.length]}
          </span>
        ))}
      </div>

      <div className="transition-title">
        {isAnalyst
          ? "DATA ANALYST"
          : "SOFTWARE ENGINEER"}
      </div>
    </div>
  );
}

export default PageTransition;