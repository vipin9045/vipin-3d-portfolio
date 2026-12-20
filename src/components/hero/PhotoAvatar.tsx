import { useRef, useEffect } from "react";
import gsap from "gsap";
import "./PhotoAvatar.css";

function PhotoAvatar() {
  const photoRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const photo = photoRef.current;

    if (!photo) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const handleMouseMove = (event: MouseEvent) => {
        const x = event.clientX / window.innerWidth - 0.5;
        const y = event.clientY / window.innerHeight - 0.5;

        gsap.to(photo, {
          rotationY: x * 16,
          rotationX: -y * 12,
          x: x * 30,
          y: y * 20,
          duration: 0.8,
          ease: "power3.out",
          overwrite: "auto",
        });
      };

      window.addEventListener("mousemove", handleMouseMove);

      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
        gsap.killTweensOf(photo);
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div className="photo-container">
      <img
        ref={photoRef}
        src="/images/profile/vipin-avatar.png"
        alt="Vipin Kumar Singh"
        className="profile-photo"
        draggable={false}
      />
    </div>
  );
}

export default PhotoAvatar;