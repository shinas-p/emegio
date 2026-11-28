import React from "react";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { usePrefersReducedMotion, MOTION_EASE } from "./MotionUtils";

interface PageTransitionProps {
  children: React.ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  const location = useLocation();
  const prefersReduced = usePrefersReducedMotion();

  if (prefersReduced) {
    return <>{children}</>;
  }

  return (
    <motion.div
      key={location.pathname}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{
        duration: 0.32,
        ease: MOTION_EASE,
      }}
      style={{ width: "100%" }}
    >
      {children}
    </motion.div>
  );
}
