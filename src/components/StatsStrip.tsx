import { motion } from "framer-motion";
import { CountUp, StaggerContainer, StaggerItem, usePrefersReducedMotion, MOTION_EASE } from "./motion/MotionUtils";

export function StatsStrip() {
  const prefersReduced = usePrefersReducedMotion();

  const stats = [
    {
      type: "text",
      value: "KG–12",
      label: "School grade coverage",
    },
    {
      type: "number",
      value: 3,
      label: "Learning divisions",
    },
    {
      type: "text",
      value: "Online",
      label: "Learn from anywhere",
    },
    {
      type: "text",
      value: "1:1",
      label: "Personalised mentorship",
    },
  ];

  return (
    <section className="stats-strip" aria-label="Key academy statistics">
      <div className="container">
        <StaggerContainer stagger={0.12} className="stats-grid">
          {stats.map((stat, i) => (
            <StaggerItem key={stat.label} direction="up" distance={16}>
              <div className="stat-block">
                {stat.type === "number" ? (
                  <strong className="stat-value">
                    <CountUp value={stat.value as number} duration={1.2} />
                  </strong>
                ) : (
                  <motion.strong
                    className="stat-value"
                    initial={prefersReduced ? {} : { opacity: 0, scale: 0.92 }}
                    whileInView={prefersReduced ? {} : { opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.08 * i, ease: MOTION_EASE }}
                  >
                    {stat.value}
                  </motion.strong>
                )}
                <span>{stat.label}</span>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
        <div className="stats-verification-note">
          * Figures and programmes aligned with EMERGIO academy curriculum schedules.
        </div>
      </div>
    </section>
  );
}
