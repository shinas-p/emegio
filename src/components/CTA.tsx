import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useGSAP, gsap, isReducedMotion } from "../animations/gsap-config";

interface CTAProps {
  title?: string;
  text?: string;
}

export function CTA({
  title = "Ready to begin your learning journey?",
  text = "Talk to our team and discover a programme that fits your learning goals.",
}: CTAProps) {
  const ctaRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (isReducedMotion() || !ctaRef.current) return;

      gsap.from(".cta-inner", {
        scrollTrigger: {
          trigger: ctaRef.current,
          start: "top 85%",
          once: true,
        },
        opacity: 0,
        y: 25,
        duration: 0.7,
        ease: "power2.out",
      });
    },
    { scope: ctaRef }
  );

  return (
    <section className="cta-band" ref={ctaRef}>
      <div className="container cta-inner">
        <div>
          <span className="eyebrow eyebrow-dark">YOUR NEXT STEP STARTS HERE</span>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <Link className="button button-dark" to="/contact#demo">
          Book a demo class <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
}
