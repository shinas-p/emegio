import { motion } from "framer-motion";
import { ScrollReveal, StaggerContainer, StaggerItem, usePrefersReducedMotion } from "./motion/MotionUtils";

const steps = [
  ["01", "Find your programme", "Explore the learning path that matches your goals."],
  ["02", "Talk with our team", "Share your needs and ask your questions."],
  ["03", "Try a demo class", "Get a feel for the EMERGIO learning experience."],
  ["04", "Start learning", "Begin your journey with a plan that suits you."],
] as const;

export function LearningSteps() {
  const prefersReduced = usePrefersReducedMotion();

  return (
    <section className="section steps-section">
      <div className="container">
        <ScrollReveal direction="up" distance={20} className="section-heading centered">
          <span className="eyebrow eyebrow-green">SIMPLE TO GET STARTED</span>
          <h2>
            Your learning journey,
            <br />
            <em>four easy steps.</em>
          </h2>
        </ScrollReveal>

        <StaggerContainer stagger={0.1} delayChildren={0.1} className="steps-grid">
          {steps.map(([num, title, desc], index) => (
            <StaggerItem key={num} direction="up" distance={20}>
              <motion.div
                className="step"
                whileHover={
                  prefersReduced
                    ? {}
                    : {
                        y: -3,
                        borderColor: "var(--lime)",
                      }
                }
                transition={{ duration: 0.25 }}
              >
                <motion.span
                  className="step-number"
                  initial={prefersReduced ? {} : { opacity: 0, scale: 0.9 }}
                  whileInView={prefersReduced ? {} : { opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.08 * index }}
                >
                  {num}
                </motion.span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
