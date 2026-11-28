import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  Users,
  MonitorPlay,
  BrainCircuit,
  GraduationCap,
} from "lucide-react";
import { MOTION_EASE, usePrefersReducedMotion } from "./motion/MotionUtils";

export function Hero() {
  const prefersReduced = usePrefersReducedMotion();

  return (
    <section className="hero">
      <div className="hero-pattern pattern-left" aria-hidden="true">
        e e e e e e e e e e
      </div>
      <div className="hero-pattern pattern-right" aria-hidden="true">
        e e e e e e e
      </div>

      <div className="container hero-grid">
        <div className="hero-copy">
          {/* 1. Small tagline fades in */}
          <motion.span
            className="eyebrow"
            initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: MOTION_EASE }}
          >
            EMERGE. EDUCATE. EMPOWER.
          </motion.span>

          {/* 2. Main headline appears with gentle upward movement */}
          <motion.h1
            initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: MOTION_EASE }}
          >
            Learning without limits.{" "}
            {/* 3. Highlighted lime-green word receives a subtle reveal */}
            <motion.span
              className="hero-highlight"
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.38, ease: MOTION_EASE }}
            >
              <em>Growing</em>
            </motion.span>{" "}
            without boundaries.
          </motion.h1>

          {/* 4. Description fades in */}
          <motion.p
            initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.48, ease: MOTION_EASE }}
          >
            Personalised online education for every learner — from school tuition to language mastery and STEM innovation.
          </motion.p>

          {/* 5. Primary and secondary buttons appear */}
          <motion.div
            className="hero-actions"
            initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.6, ease: MOTION_EASE }}
          >
            <motion.div
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              className="btn-motion-wrap"
            >
              <Link className="button button-lime" to="/programs">
                <span>Explore programmes</span>
                <ArrowRight size={18} className="btn-icon" />
              </Link>
            </motion.div>

            <motion.div
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              className="btn-motion-wrap"
            >
              <Link className="button button-outline" to="/contact#demo">
                <CalendarDays size={17} className="btn-icon-lead" />
                <span>Book a free demo</span>
              </Link>
            </motion.div>
          </motion.div>

          {/* 6. Feature highlights appear with small stagger */}
          <div className="hero-benefits">
            {[
              { icon: Users, text: "1:1 mentorship" },
              { icon: MonitorPlay, text: "Live classes" },
              { icon: BrainCircuit, text: "AI-powered learning" },
            ].map((feat, index) => {
              const Icon = feat.icon;
              return (
                <motion.span
                  key={feat.text}
                  initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.72 + index * 0.09,
                    ease: MOTION_EASE,
                  }}
                >
                  <Icon />
                  {feat.text}
                </motion.span>
              );
            })}
          </div>
        </div>

        {/* Hero Visual */}
        <div className="hero-visual">
          <div className="hero-orbit" aria-hidden="true" />

          {/* Decorative brand symbol with slow, low-amplitude movement */}
          <motion.div
            className="hero-big-e"
            aria-hidden="true"
            initial={prefersReduced ? { opacity: 0.95 } : { opacity: 0, scale: 0.92 }}
            animate={
              prefersReduced
                ? { opacity: 0.95, scale: 1 }
                : {
                    opacity: 0.95,
                    scale: 1,
                    rotate: [-8, -6, -8],
                    y: [-3, 3, -3],
                  }
            }
            transition={
              prefersReduced
                ? { duration: 0.5 }
                : {
                    opacity: { duration: 0.8, delay: 0.25 },
                    scale: { duration: 0.8, delay: 0.25 },
                    rotate: { duration: 8, repeat: Infinity, ease: "easeInOut" },
                    y: { duration: 8, repeat: Infinity, ease: "easeInOut" },
                  }
            }
          >
            e
          </motion.div>

          {/* 7. Student hero image entrance + subtle ambient floating */}
          <motion.div
            className="hero-student-wrap"
            initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.35, ease: MOTION_EASE }}
          >
            <motion.div
              animate={prefersReduced ? undefined : { y: [-2, 3, -2] }}
              transition={
                prefersReduced
                  ? undefined
                  : { duration: 6, repeat: Infinity, ease: "easeInOut" }
              }
            >
              <img
                className="hero-student"
                src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=900&q=85"
                alt="Young learner smiling with books"
                loading="eager"
              />
            </motion.div>
          </motion.div>

          {/* 8. Floating information card appears with subtle scale transition */}
          <motion.div
            className="hero-float-card"
            initial={prefersReduced ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.88, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.82, ease: MOTION_EASE }}
          >
            <motion.div
              style={{ display: "flex", alignItems: "center", gap: 10 }}
              animate={prefersReduced ? undefined : { y: [0, -3, 0] }}
              transition={
                prefersReduced
                  ? undefined
                  : { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }
              }
            >
              <GraduationCap />
              <div>
                <strong>KG – 12</strong>
                <small>Online tuition</small>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-caption"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.95 }}
          >
            A brighter way to learn.
          </motion.div>
        </div>
      </div>

      <div className="hero-wave" aria-hidden="true" />
    </section>
  );
}
