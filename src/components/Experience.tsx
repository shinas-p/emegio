import { motion } from "framer-motion";
import { Users, Award, BrainCircuit, Target, Clock3, HeartHandshake } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem, usePrefersReducedMotion, MOTION_EASE } from "./motion/MotionUtils";

export const benefits = [
  { icon: Users, title: "Personal attention", desc: "A learning experience shaped around individual needs." },
  { icon: Award, title: "Experienced tutors", desc: "Guidance from educators who support student progress." },
  { icon: BrainCircuit, title: "Interactive learning", desc: "Engaging lessons designed to make learning active." },
  { icon: Target, title: "Exam-focused support", desc: "Structured revision and assessment opportunities." },
  { icon: Clock3, title: "Flexible learning", desc: "Online learning designed to fit around busy routines." },
  { icon: HeartHandshake, title: "Supportive approach", desc: "A welcoming environment where learners can grow." },
];

export function Experience() {
  const prefersReduced = usePrefersReducedMotion();

  return (
    <section className="section experience-section" id="experience">
      <div className="container experience-grid">
        {/* Visual with student photo and stamp */}
        <ScrollReveal direction="right" distance={24} className="experience-visual">
          <img
            src="https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1000&q=85"
            alt="Students learning together in a classroom"
            loading="lazy"
          />
          <motion.div
            className="experience-stamp"
            initial={prefersReduced ? {} : { scale: 0.9, opacity: 0, rotate: 0 }}
            whileInView={prefersReduced ? {} : { scale: 1, opacity: 1, rotate: 8 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: 0.25, ease: MOTION_EASE }}
          >
            <span>LEARN</span>
            <strong>
              with
              <br />
              purpose.
            </strong>
          </motion.div>
        </ScrollReveal>

        {/* Copy and Staggered Benefit Items */}
        <div>
          <ScrollReveal direction="up" distance={18}>
            <span className="eyebrow eyebrow-green">THE EMERGIO EXPERIENCE</span>
            <h2>
              More than lessons.
              <br />
              <em>A way to grow.</em>
            </h2>
            <p className="lead">
              We believe every learner has potential. Our approach brings together personal guidance, engaging teaching and meaningful practice.
            </p>
          </ScrollReveal>

          <StaggerContainer stagger={0.08} delayChildren={0.15} className="benefit-grid">
            {benefits.map((b) => {
              const Icon = b.icon;
              return (
                <StaggerItem key={b.title} direction="up" distance={16}>
                  <div className="benefit">
                    <motion.span
                      className="benefit-icon-wrap"
                      initial={prefersReduced ? {} : { scale: 0.85, opacity: 0 }}
                      whileInView={prefersReduced ? {} : { scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.45, ease: MOTION_EASE }}
                      whileHover={prefersReduced ? {} : { scale: 1.08 }}
                    >
                      <Icon size={19} />
                    </motion.span>
                    <div>
                      <h3>{b.title}</h3>
                      <p>{b.desc}</p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
