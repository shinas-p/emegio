import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { usePrefersReducedMotion } from "./MotionUtils";

export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    if (hash) {
      // Find element matching hash
      const targetId = hash.replace("#", "");
      const element = document.getElementById(targetId);
      if (element) {
        const offset = 95; // height of sticky header plus padding
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: prefersReduced ? "auto" : "smooth",
        });
        return;
      }
    }

    // Default: smooth scroll or instant scroll to top on route change
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: prefersReduced ? "auto" : "instant",
    });
  }, [pathname, hash, prefersReduced]);

  return null;
}
