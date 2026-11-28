import { useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  Users,
  MonitorPlay,
  BrainCircuit,
  GraduationCap,
} from "lucide-react";
import { useGSAP, gsap, isReducedMotion } from "../animations/gsap-config";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (isReducedMotion() || !heroRef.current) return;

      const tl = gsap.timeline({
        defaults: { ease: "power2.out" },
      });

      // 1. Tagline fades in
      tl.from(".hero .eyebrow", {
        opacity: 0,
        y: 20,
        duration: 0.5,
      });

      // 2. Headline smoothly reveals
      tl.from(
        ".hero h1",
        {
          opacity: 0,
          y: 26,
          duration: 0.7,
          ease: "power3.out",
        },
        "-=0.25"
      );

      // 3. Description fades in and moves slightly upward
      tl.from(
        ".hero-copy > p",
        {
          opacity: 0,
          y: 20,
          duration: 0.6,
        },
        "-=0.3"
      );

      // 4. Primary CTA appears
      tl.from(
        ".hero-actions > a:first-child",
        {
          opacity: 0,
          y: 20,
          duration: 0.5,
        },
        "-=0.25"
      );

      // 5. Secondary CTA appears
      tl.from(
        ".hero-actions > a:last-child",
        {
          opacity: 0,
          y: 20,
          duration: 0.5,
        },
        "-=0.35"
      );

      // Benefits tags entrance
      tl.from(
        ".hero-benefits span",
        {
          opacity: 0,
          y: 15,
          duration: 0.45,
          stagger: 0.08,
        },
        "-=0.2"
      );

      // 6. Hero image enters smoothly
      tl.from(
        ".hero-student",
        {
          opacity: 0,
          x: 35,
          scale: 0.95,
          duration: 0.8,
          ease: "power2.out",
        },
        "-=0.7"
      );

      // Floating card & caption
      tl.from(
        ".hero-float-card",
        {
          opacity: 0,
          scale: 0.9,
          y: 15,
          duration: 0.5,
          ease: "back.out(1.4)",
        },
        "-=0.3"
      );

      tl.from(
        ".hero-caption",
        {
          opacity: 0,
          duration: 0.4,
        },
        "-=0.2"
      );
    },
    { scope: heroRef }
  );

  return (
    <section className="hero" ref={heroRef}>
      <div className="hero-pattern pattern-left">e e e e e e e e e e</div>
      <div className="hero-pattern pattern-right">e e e e e e e</div>
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">EMERGE. EDUCATE. EMPOWER.</span>
          <h1>
            Learning without limits. <em>Growing</em> without boundaries.
          </h1>
          <p>
            Personalised online education for every learner — from school tuition to language mastery and STEM innovation.
          </p>
          <div className="hero-actions">
            <Link className="button button-lime" to="/programs">
              Explore programmes <ArrowRight size={18} />
            </Link>
            <Link className="button button-outline" to="/contact#demo">
              <CalendarDays size={17} /> Book a free demo
            </Link>
          </div>
          <div className="hero-benefits">
            <span>
              <Users />
              1:1 mentorship
            </span>
            <span>
              <MonitorPlay />
              Live classes
            </span>
            <span>
              <BrainCircuit />
              AI-powered learning
            </span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-orbit"></div>
          <div className="hero-big-e">e</div>
          <img
            className="hero-student"
            src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=900&q=85"
            alt="Young learner smiling with books"
          />
          <div className="hero-float-card">
            <GraduationCap />
            <div>
              <strong>KG – 12</strong>
              <small>Online tuition</small>
            </div>
          </div>
          <div className="hero-caption">A brighter way to learn.</div>
        </div>
      </div>
      <div className="hero-wave"></div>
    </section>
  );
}
