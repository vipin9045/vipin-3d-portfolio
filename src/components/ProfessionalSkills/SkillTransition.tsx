
import { useLayoutEffect, useRef } from "react";
import type { CSSProperties } from "react";
import gsap from "gsap";

type SkillTransitionProps = {
  name: string;
  color: string;
  reverse?: boolean;
  onComplete: () => void;
};

function SkillTransition({
  name,
  color,
  reverse = false,
  onComplete,
}: SkillTransitionProps) {

  const overlayRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches) {
      const frame = requestAnimationFrame(onComplete);
      return () => cancelAnimationFrame(frame);
    }

    const ctx = gsap.context(() => {

      const timeline = gsap.timeline({
        onComplete,
      });

      timeline.fromTo(
        ".skill-transition-overlay",
        { opacity: 0 },
        { opacity: 1, duration: 0.3 }
      );

      timeline.fromTo(
        ".skill-tunnel-ring",
        {
          scale: reverse ? 6 : 0.1,
          opacity: 0,
          rotation: 0,
        },
        {
          scale: reverse ? 0.1 : 6,
          opacity: 0.8,
          rotation: 30,
          duration: 1.2,
          stagger: 0.08,
          ease: "power2.in",
        },
        0.1
      );

      timeline.fromTo(
        ".skill-transition-title",
        {
          scale: 0.5,
          opacity: 0,
        },
        {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
        },
        0.4
      );

      timeline.to(
        ".skill-transition-title",
        {
          scale: reverse ? 0.3 : 2,
          opacity: 0,
          duration: 0.4,
        },
        1.4
      );

      timeline.to(
        ".skill-transition-overlay",
        {
          opacity: 0,
          duration: 0.4,
        },
        1.9
      );

    }, overlayRef);

    return () => ctx.revert();

  }, [name, color, reverse, onComplete]);

  return (
    <div
      ref={overlayRef}
      className="skill-transition-overlay"
      style={{
        "--transition-color": color,
      } as CSSProperties}
      aria-hidden="true"
    >
      <div className="skill-transition-tunnel">
        {Array.from({ length: 10 }, (_, index) => (
          <div
            key={index}
            className="skill-tunnel-ring"
          />
        ))}
      </div>

      <h1 className="skill-transition-title">
        {reverse ? "PROFESSIONAL SKILLS" : name}
      </h1>
    </div>
  );
}

export default SkillTransition;
