import { useRef } from "react";
import { useGSAP, gsap, isReducedMotion } from "../animations/gsap-config";

export function StatsStrip() {
  const stripRef = useRef<HTMLElement>(null);
  const countRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (isReducedMotion() || !stripRef.current) return;

      const trigger = {
        trigger: stripRef.current,
        start: "top 85%",
        once: true,
      };

      // Entrance of stat columns
      gsap.from(".stats-grid > div", {
        scrollTrigger: trigger,
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
      });

      // Count up for numeric value (3 divisions)
      const obj = { val: 0 };
      gsap.to(obj, {
        val: 3,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: trigger,
        onUpdate: () => {
          if (countRef.current) {
            countRef.current.textContent = String(Math.round(obj.val));
          }
        },
      });
    },
    { scope: stripRef }
  );

  return (
    <section className="stats-strip" ref={stripRef}>
      <div className="container stats-grid">
        <div>
          <strong>KG–12</strong>
          <span>School grade coverage</span>
        </div>
        <div>
          <strong ref={countRef}>3</strong>
          <span>Learning divisions</span>
        </div>
        <div>
          <strong>Online</strong>
          <span>Learn from anywhere</span>
        </div>
        <div>
          <strong>1:1</strong>
          <span>Personalised mentorship</span>
        </div>
      </div>
    </section>
  );
}
