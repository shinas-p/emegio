import { useRef } from "react";
import { Users, Award, BrainCircuit, Target, Clock3, HeartHandshake } from "lucide-react";
import { useGSAP, gsap, isReducedMotion } from "../animations/gsap-config";

export const benefits = [
  { icon: Users, title: "Personal attention", desc: "A learning experience shaped around individual needs." },
  { icon: Award, title: "Experienced tutors", desc: "Guidance from educators who support student progress." },
  { icon: BrainCircuit, title: "Interactive learning", desc: "Engaging lessons designed to make learning active." },
  { icon: Target, title: "Exam-focused support", desc: "Structured revision and assessment opportunities." },
  { icon: Clock3, title: "Flexible learning", desc: "Online learning designed to fit around busy routines." },
  { icon: HeartHandshake, title: "Supportive approach", desc: "A welcoming environment where learners can grow." },
];

export function Experience() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (isReducedMotion() || !containerRef.current) return;

      gsap.from(".experience-visual", {
        scrollTrigger: {
          trigger: ".experience-visual",
          start: "top 85%",
          once: true,
        },
        opacity: 0,
        x: -30,
        duration: 0.8,
        ease: "power2.out",
      });

      gsap.from(".experience-grid > div:last-child > .eyebrow, .experience-grid > div:last-child > h2, .experience-grid > div:last-child > .lead", {
        scrollTrigger: {
          trigger: ".experience-grid > div:last-child",
          start: "top 85%",
          once: true,
        },
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
      });

      gsap.from(".benefit-grid .benefit", {
        scrollTrigger: {
          trigger: ".benefit-grid",
          start: "top 85%",
          once: true,
        },
        opacity: 0,
        y: 20,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
      });
    },
    { scope: containerRef }
  );

  return (
    <section className="section experience-section" id="experience" ref={containerRef}>
      <div className="container experience-grid">
        <div className="experience-visual">
          <img
            src="https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1000&q=85"
            alt="Students learning together in a classroom"
          />
          <div className="experience-stamp">
            <span>LEARN</span>
            <strong>
              with
              <br />
              purpose.
            </strong>
          </div>
        </div>
        <div>
          <span className="eyebrow eyebrow-green">THE EMERGIO EXPERIENCE</span>
          <h2>
            More than lessons.
            <br />
            <em>A way to grow.</em>
          </h2>
          <p className="lead">
            We believe every learner has potential. Our approach brings together personal guidance, engaging teaching and meaningful practice.
          </p>
          <div className="benefit-grid">
            {benefits.map((b) => {
              const Icon = b.icon;
              return (
                <div className="benefit" key={b.title}>
                  <span>
                    <Icon size={19} />
                  </span>
                  <div>
                    <h3>{b.title}</h3>
                    <p>{b.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
