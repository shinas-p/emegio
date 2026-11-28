import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal, usePrefersReducedMotion } from "./motion/MotionUtils";

interface CTAProps {
  title?: string;
  text?: string;
}

export function CTA({
  title = "Ready to begin your learning journey?",
  text = "Talk to our team and discover a programme that fits your learning goals.",
}: CTAProps) {
  const prefersReduced = usePrefersReducedMotion();

  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <ScrollReveal direction="up" distance={20} className="cta-copy">
          <span className="eyebrow eyebrow-dark">YOUR NEXT STEP STARTS HERE</span>
          <h2>{title}</h2>
          <p>{text}</p>
        </ScrollReveal>

        <ScrollReveal direction="left" distance={20} delay={0.15}>
          <motion.div
            whileHover={prefersReduced ? {} : { y: -2 }}
            whileTap={prefersReduced ? {} : { scale: 0.98 }}
          >
            <Link className="button button-dark cta-button" to="/contact#demo">
              <span>Book a demo class</span>
              <motion.span
                className="btn-icon"
                whileHover={prefersReduced ? {} : { x: 2, y: -2 }}
              >
                <ArrowUpRight size={18} />
              </motion.span>
            </Link>
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  );
}
