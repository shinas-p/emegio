import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, CheckCircle2, GraduationCap, Languages, Lightbulb } from "lucide-react";
import { useGSAP, gsap, isReducedMotion } from "../animations/gsap-config";

export const programmes = [
  {
    slug: "school-tuition",
    title: "Complete School Tuition",
    subtitle: "KG – 12",
    icon: GraduationCap,
    desc: "Build strong foundations and academic confidence with subject-focused tuition, exam revision and individual attention.",
    items: ["All core subjects", "Exam revision & preparation", "One-to-one tutoring"],
    tone: "mint",
  },
  {
    slug: "language-mastery",
    title: "Language Mastery",
    subtitle: "LingoVerse & Qalam",
    icon: Languages,
    desc: "Grow your confidence and communication skills through structured language learning and personalised practice.",
    items: ["English, Hindi & French", "Arabic proficiency", "Reading, writing & speaking"],
    tone: "cream",
  },
  {
    slug: "stemvision",
    title: "STEMVision",
    subtitle: "Innovation programme",
    icon: Lightbulb,
    desc: "Encourage curiosity, logical thinking and future-ready skills through science, mathematics and technology.",
    items: ["Science & Mathematics", "Technology & AI", "Innovation & problem solving"],
    tone: "mint",
  },
] as const;

export function ProgramCard({ p }: { p: (typeof programmes)[number] }) {
  const Icon = p.icon;
  return (
    <article className={`program-card ${p.tone}`}>
      <div className="program-top">
        <span className="program-icon">
          <Icon size={27} />
        </span>
        <div>
          <h3>{p.title}</h3>
          <span className="program-tag">{p.subtitle}</span>
        </div>
      </div>
      <p>{p.desc}</p>
      <ul>
        {p.items.map((i) => (
          <li key={i}>
            <CheckCircle2 size={16} />
            {i}
          </li>
        ))}
      </ul>
      <Link className="text-link" to={`/programs/${p.slug}`}>
        Explore programme <ArrowUpRight size={17} />
      </Link>
    </article>
  );
}

export function ProgramSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (isReducedMotion() || !sectionRef.current) return;

      gsap.from(".programmes-section .split-heading", {
        scrollTrigger: {
          trigger: ".programmes-section .split-heading",
          start: "top 85%",
          once: true,
        },
        opacity: 0,
        y: 25,
        duration: 0.7,
        ease: "power2.out",
      });

      gsap.from(".programmes-section .program-card", {
        scrollTrigger: {
          trigger: ".programmes-section .program-grid",
          start: "top 85%",
          once: true,
        },
        opacity: 0,
        y: 30,
        duration: 0.7,
        stagger: 0.12,
        ease: "power2.out",
      });
    },
    { scope: sectionRef }
  );

  return (
    <section className="section programmes-section" ref={sectionRef}>
      <div className="container">
        <div className="section-heading split-heading">
          <div>
            <span className="eyebrow eyebrow-green">LEARN YOUR WAY</span>
            <h2>
              Programmes designed
              <br />
              for <em>every possibility.</em>
            </h2>
          </div>
          <p>
            From essential school learning to language confidence and future-ready skills, find the right path with EMERGIO.
          </p>
        </div>
        <div className="program-grid">
          {programmes.map((p) => (
            <ProgramCard key={p.slug} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
