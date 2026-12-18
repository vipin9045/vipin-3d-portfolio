import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import "./AnimatedName.css";

const fullName = "VIPIN KUMAR SINGH";
const symbols = "0123456789<>/{ }#$%&@";

function AnimatedName() {
  const containerRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const name = nameRef.current;

    if (!container || !name) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const letters =
        name.querySelectorAll<HTMLElement>(".name-letter");

      gsap.fromTo(
        letters,
        {
          opacity: 0,
          y: 60,
          rotationX: -90,
        },
        {
          opacity: 1,
          y: 0,
          rotationX: 0,
          duration: 0.8,
          stagger: 0.07,
          ease: "power3.out",
        }
      );

      const timers: ReturnType<typeof setInterval>[] = [];

      letters.forEach((letter, index) => {
        const original = letter.dataset.letter || "";
        const display =
          letter.querySelector<HTMLElement>(".letter-display");

        if (!display) return;

        let count = 0;

        const timer = setInterval(() => {
          display.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

          count++;

          if (count >= 10 + index * 2) {
            clearInterval(timer);
            display.textContent = original;
            letter.classList.add("revealed");
          }
        }, 50);

        timers.push(timer);
      });

      const handleMouseMove = (event: MouseEvent) => {
        const x = event.clientX / window.innerWidth - 0.5;
        const y = event.clientY / window.innerHeight - 0.5;

        gsap.to(name, {
          rotationY: x * 12,
          rotationX: -y * 10,
          duration: 0.8,
          ease: "power2.out",
          overwrite: "auto",
        });
      };

      window.addEventListener("mousemove", handleMouseMove);

      return () => {
        timers.forEach(clearInterval);

        window.removeEventListener(
          "mousemove",
          handleMouseMove
        );

        gsap.killTweensOf(name);

        letters.forEach((letter) => {
          const display =
            letter.querySelector<HTMLElement>(".letter-display");

          if (display) {
            display.textContent = letter.dataset.letter || "";
          }

          letter.classList.remove("revealed");
        });
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div className="name-container" ref={containerRef}>
      <h1
        className="animated-name"
        ref={nameRef}
        aria-label={fullName}
      >
        {fullName.split(" ").map((word) => (
          <span className="name-word" key={word} aria-hidden="true">
            {word.split("").map((letter, index) => (
              <span
                className="name-letter"
                data-letter={letter}
                key={index}
              >
                <span className="letter-display">{letter}</span>
              </span>
            ))}
          </span>
        ))}
      </h1>

      <span className="floating-code code-one" aria-hidden="true">
        {"</>"}
      </span>

      <span className="floating-code code-two" aria-hidden="true">
        1024
      </span>

      <span className="floating-code code-three" aria-hidden="true">
        {"{}"}
      </span>

      <span className="floating-code code-four" aria-hidden="true">
        256
      </span>
    </div>
  );
}

export default AnimatedName;