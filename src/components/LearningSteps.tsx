import { useRef } from "react";
import { useGSAP, gsap, isReducedMotion } from "../animations/gsap-config";

export function LearningSteps() {
  const steps = [
    ["01", "Find your programme", "Explore the learning path that matches your goals."],
    ["02", "Talk with our team", "Share your needs and ask your questions."],
    ["03", "Try a demo class", "Get a feel for the EMERGIO learning experience."],
    ["04", "Start learning", "Begin your journey with a plan that suits you."],
  ] as const;

  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (isReducedMotion() || !sectionRef.current) return;

      gsap.from(".steps-section .section-heading", {
        scrollTrigger: {
          trigger: ".steps-section .section-heading",
          start: "top 85%",
          once: true,
        },
        opacity: 0,
        y: 20,
        duration: 0.65,
        ease: "power2.out",
      });

      gsap.from(".steps-grid .step", {
        scrollTrigger: {
          trigger: ".steps-grid",
          start: "top 85%",
          once: true,
        },
        opacity: 0,
        y: 25,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
      });
    },
    { scope: sectionRef }
  );

  return (
    <section className="section steps-section" ref={sectionRef}>
      <div className="container">
        <div className="section-heading centered">
          <span className="eyebrow eyebrow-green">SIMPLE TO GET STARTED</span>
          <h2>
            Your learning journey,
            <br />
            <em>four easy steps.</em>
          </h2>
        </div>
        <div className="steps-grid">
          {steps.map((s) => (
            <div className="step" key={s[0]}>
              <span>{s[0]}</span>
              <h3>{s[1]}</h3>
              <p>{s[2]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
