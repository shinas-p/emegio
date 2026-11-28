import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, GraduationCap, Languages, Lightbulb } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem, usePrefersReducedMotion } from "./motion/MotionUtils";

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
  const prefersReduced = usePrefersReducedMotion();

  return (
    <motion.article
      className={`program-card ${p.tone}`}
      whileHover={
        prefersReduced
          ? {}
          : {
              y: -6,
              boxShadow: "0 20px 42px rgba(0, 42, 32, 0.12)",
              borderColor: "rgba(181, 244, 59, 0.6)",
            }
      }
      transition={{ duration: 0.28, ease: "easeOut" }}
    >
      <div className="program-top">
        <motion.span
          className="program-icon"
          whileHover={prefersReduced ? {} : { scale: 1.08 }}
          transition={{ duration: 0.25 }}
        >
          <Icon size={27} />
        </motion.span>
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
            <span>{i}</span>
          </li>
        ))}
      </ul>

      <Link className="text-link" to={`/programs/${p.slug}`}>
        <span>Explore programme</span>
        <motion.span
          className="text-link-arrow"
          initial={false}
          whileHover={prefersReduced ? {} : { x: 3, y: -3 }}
          transition={{ duration: 0.2 }}
        >
          <ArrowUpRight size={17} />
        </motion.span>
      </Link>
    </motion.article>
  );
}

export function ProgramSection() {
  return (
    <section className="section programmes-section">
      <div className="container">
        <ScrollReveal direction="up" distance={20} className="section-heading split-heading">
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
        </ScrollReveal>

        <StaggerContainer stagger={0.12} className="program-grid">
          {programmes.map((p) => (
            <StaggerItem key={p.slug} direction="up" distance={24}>
              <ProgramCard p={p} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
