import { useRef } from "react";
import type { MouseEvent, CSSProperties } from "react";

type SkillOrbProps = {
  name: string;
  color: string;
  logo?: string;
  onClick: () => void;
};

function SkillOrb({ name, color, logo, onClick }: SkillOrbProps) {
  const orbRef = useRef<HTMLButtonElement>(null);

  function handleMouseMove(event: MouseEvent<HTMLButtonElement>) {
    const orb = orbRef.current;

    if (!orb) return;

    const rect = orb.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const rotateX = ((y - rect.height / 2) / rect.height) * -24;
    const rotateY = ((x - rect.width / 2) / rect.width) * 24;

    orb.style.setProperty("--rotate-x", `${rotateX}deg`);
    orb.style.setProperty("--rotate-y", `${rotateY}deg`);
  }

  function handleMouseLeave() {
    const orb = orbRef.current;

    if (!orb) return;

    orb.style.setProperty("--rotate-x", "0deg");
    orb.style.setProperty("--rotate-y", "0deg");
  }

  return (
    <button
      ref={orbRef}
      type="button"
      className="skill-orb"
      style={
        {
          "--skill-color": color,
        } as CSSProperties
      }
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      aria-label={`Explore ${name}`}
    >
      <div className="skill-orb-glow" />

      <div className="skill-orb-logo">
        {logo ? (
          <img src={logo} alt="" />
        ) : (
          <span>{name.substring(0, 2).toUpperCase()}</span>
        )}
      </div>

      <div className="skill-orb-platform">
        <div className="skill-orb-ring" />
      </div>

      <span className="skill-orb-name">{name}</span>
    </button>
  );
}

export default SkillOrb;
