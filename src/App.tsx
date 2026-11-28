import React, { useState } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { supabase, supabaseConfigured } from "./lib/supabase";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { ProgramSection } from "./components/ProgramCard";
import { Experience } from "./components/Experience";
import { LearningSteps } from "./components/LearningSteps";
import { StatsStrip } from "./components/StatsStrip";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";
import { ScrollToTop } from "./components/motion/ScrollToTop";
import { PageTransition } from "./components/motion/PageTransition";
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
  usePrefersReducedMotion,
} from "./components/motion/MotionUtils";

const PHONE = "+91 79070 32058";
const EMAIL = "emergioeducation@gmail.com";
const INSTA = "https://www.instagram.com/emergio_education/";
const waLink = `https://wa.me/917907032058?text=${encodeURIComponent(
  "Hello EMERGIO Education, I would like to know more about your programmes."
)}`;

function Home() {
  return (
    <>
      <Hero />
      <ProgramSection />
      <Experience />
      <LearningSteps />
      <StatsStrip />
      <CTA
        title="Help your potential emerge."
        text="Connect with EMERGIO and take the first step towards a more personalised learning experience."
      />
    </>
  );
}

function PageHero({
  eyebrow,
  title,
  desc,
}: {
  eyebrow: string;
  title: string;
  desc: string;
}) {
  return (
    <section className="page-hero">
      <div className="container">
        <ScrollReveal direction="up" distance={18}>
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{desc}</p>
        </ScrollReveal>
      </div>
      <div className="page-hero-pattern" aria-hidden="true">
        e e e e e e e e e
      </div>
    </section>
  );
}

function About() {
  return (
    <>
      <PageHero
        eyebrow="GET TO KNOW US"
        title="Education with purpose. Learning with possibility."
        desc="EMERGIO Education brings together school tuition, language learning and innovation-focused programmes to support learners on their journey."
      />

      <section className="section">
        <div className="container about-grid">
          <ScrollReveal direction="up" distance={20}>
            <span className="eyebrow eyebrow-green">OUR APPROACH</span>
            <h2>
              Emerge. Educate.
              <br />
              <em>Empower.</em>
            </h2>
          </ScrollReveal>

          <ScrollReveal direction="up" distance={20} delay={0.1}>
            <p className="lead">
              Our name reflects the belief that education can help every learner emerge with confidence, grow through knowledge and feel empowered to pursue their goals.
            </p>
            <p>
              Through online learning, personalised mentorship and a broad range of educational programmes, EMERGIO aims to make learning more accessible and meaningful.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="mission-section">
        <div className="container mission-grid">
          <ScrollReveal direction="up" distance={22}>
            <span className="eyebrow">OUR MISSION</span>
            <h2>Make learning personal, engaging and accessible.</h2>
            <p>
              To support learners through thoughtful teaching, individual guidance and opportunities to develop knowledge and skills.
            </p>
          </ScrollReveal>

          <ScrollReveal direction="up" distance={22} delay={0.12}>
            <span className="eyebrow">OUR VISION</span>
            <h2>Empower confident, curious learners.</h2>
            <p>
              To contribute to a generation of lifelong learners who are ready to grow, adapt and make a positive impact.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <CTA />
    </>
  );
}

function Programs() {
  return (
    <>
      <PageHero
        eyebrow="EXPLORE EMERGIO"
        title="Find the learning path that moves you forward."
        desc="Explore our three educational divisions and discover the programme that best fits your learning goals."
      />
      <ProgramSection />
      <CTA />
    </>
  );
}

const detailContent: Record<
  string,
  {
    eyebrow: string;
    title: string;
    desc: string;
    features: string[];
    sections: { title: string; body: string }[];
  }
> = {
  "school-tuition": {
    eyebrow: "COMPLETE SCHOOL TUITION · KG–12",
    title: "Strong foundations. Confident progress.",
    desc: "Subject-focused online tuition designed to support school learning, strengthen understanding and help students prepare for examinations.",
    features: [
      "Subject-based learning",
      "Exam revision and preparation",
      "One-to-one tutoring",
      "Support across advertised school subjects",
    ],
    sections: [
      {
        title: "Learning that meets students where they are",
        body: "Build understanding across subjects with guidance shaped around each learner's current level, goals and school requirements.",
      },
      {
        title: "Subjects offered",
        body: "Arabic, English, Science, Physics, Social Studies, Mathematics, Malayalam, Hindi and Biology. Availability by grade and curriculum should be confirmed with the academy.",
      },
    ],
  },
  "language-mastery": {
    eyebrow: "LINGOVERSE & QALAM",
    title: "Find your voice. Open up a world of language.",
    desc: "Develop language confidence through learning opportunities focused on communication, reading, writing and speaking.",
    features: [
      "LingoVerse: English, Hindi and French",
      "Qalam: Arabic proficiency",
      "Reading and writing development",
      "Speaking practice and cultural understanding",
    ],
    sections: [
      {
        title: "LingoVerse",
        body: "Explore English, Hindi and French through language learning designed to build confidence and fluency.",
      },
      {
        title: "Qalam",
        body: "Develop Arabic proficiency through reading, writing, speaking and cultural understanding.",
      },
    ],
  },
  stemvision: {
    eyebrow: "STEMVISION · INNOVATION",
    title: "Curiosity today. Possibilities tomorrow.",
    desc: "An innovation-focused learning direction connecting science, mathematics, technology and the world of AI.",
    features: [
      "Science and Mathematics",
      "Technology and AI",
      "Innovation and problem solving",
      "Curiosity-led learning",
    ],
    sections: [
      {
        title: "Think, explore and create",
        body: "STEMVision is presented as an opportunity to develop curiosity and problem-solving through science, mathematics and technology.",
      },
      {
        title: "Future-ready curiosity",
        body: "Explore emerging technology and AI concepts in a way that encourages learners to ask questions and think creatively. Specific modules and age ranges should be confirmed with EMERGIO.",
      },
    ],
  },
};

function ProgramDetail({ slug }: { slug: string }) {
  const d = detailContent[slug];
  if (!d) return <NotFound />;

  return (
    <>
      <PageHero eyebrow={d.eyebrow} title={d.title} desc={d.desc} />

      <section className="section">
        <div className="container detail-grid">
          <ScrollReveal direction="up" distance={20}>
            <span className="eyebrow eyebrow-green">WHAT YOU CAN EXPLORE</span>
            <h2>
              A learning experience built around <em>your growth.</em>
            </h2>
          </ScrollReveal>

          <StaggerContainer stagger={0.08} className="feature-list">
            {d.features.map((f) => (
              <StaggerItem key={f} direction="up" distance={14}>
                <div>
                  <CheckCircle2 size={18} />
                  <span>{f}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {d.sections.map((s, i) => (
        <section className={`detail-band ${i % 2 ? "light" : ""}`} key={s.title}>
          <div className="container detail-band-inner">
            <ScrollReveal direction="up" distance={16} className="detail-number">
              0{i + 1}
            </ScrollReveal>
            <ScrollReveal direction="up" distance={20} delay={0.08}>
              <h2>{s.title}</h2>
              <p>{s.body}</p>
            </ScrollReveal>
          </div>
        </section>
      ))}

      <CTA
        title="Interested in this programme?"
        text="Contact our team to ask about availability, learning options and a demo class."
      />
    </>
  );
}

function ContactForm({ demo = false }: { demo?: boolean }) {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const prefersReduced = usePrefersReducedMotion();

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("");
    const form = e.currentTarget;
    const data = new FormData(form);

    const payload = {
      full_name: String(data.get("full_name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      phone: String(data.get("phone") || "").trim(),
      country: String(data.get("country") || "").trim(),
      grade: String(data.get("grade") || "").trim(),
      program: String(data.get("program") || "").trim(),
      message: String(data.get("message") || "").trim(),
      consent: data.get("consent") === "on",
    };

    if (!payload.full_name || !payload.phone || !payload.consent) {
      setStatus("Please complete the required fields and consent.");
      return;
    }

    if (
      payload.full_name.length > 100 ||
      payload.phone.length > 30 ||
      payload.message.length > 1500
    ) {
      setStatus("Please check the length of your details.");
      return;
    }

    if (!supabaseConfigured || !supabase) {
      setStatus(
        "The online form is not connected yet. Please contact us by WhatsApp or email."
      );
      return;
    }

    setBusy(true);
    const table = demo ? "demo_bookings" : "enquiries";
    const row = demo
      ? {
          parent_name: payload.full_name,
          student_name: String(data.get("student_name") || "").trim(),
          email: payload.email || null,
          phone: payload.phone,
          country: payload.country || null,
          grade: payload.grade || null,
          program: payload.program || null,
          preferred_time: String(data.get("preferred_time") || "").trim() || null,
          consent: payload.consent,
        }
      : {
          full_name: payload.full_name,
          email: payload.email || null,
          phone: payload.phone,
          country: payload.country || null,
          grade: payload.grade || null,
          program: payload.program || null,
          message: payload.message || null,
          consent: payload.consent,
        };

    const { error } = await (supabase.from(table) as any).insert(row);
    setBusy(false);

    if (error) {
      setStatus(
        "We couldn't submit your request right now. Please try WhatsApp or email."
      );
      return;
    }

    form.reset();
    setStatus(
      "Thank you! Your request has been received. The EMERGIO team can follow up with you."
    );
  }

  return (
    <form className="enquiry-form" onSubmit={submit}>
      <div className="form-grid">
        <label>
          {demo ? "Parent / guardian name" : "Your name"} *
          <input
            name="full_name"
            required
            maxLength={100}
            placeholder="Enter your name"
          />
        </label>

        {demo && (
          <label>
            Student name
            <input
              name="student_name"
              maxLength={100}
              placeholder="Student's name"
            />
          </label>
        )}

        <label>
          Email address
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
          />
        </label>

        <label>
          WhatsApp / phone number *
          <input
            name="phone"
            required
            maxLength={30}
            placeholder="+ country code"
          />
        </label>

        <label>
          Country
          <input name="country" placeholder="Your country" />
        </label>

        <label>
          Grade / level
          <select name="grade" defaultValue="">
            <option value="">Select grade</option>
            {[
              "KG",
              "Grade 1",
              "Grade 2",
              "Grade 3",
              "Grade 4",
              "Grade 5",
              "Grade 6",
              "Grade 7",
              "Grade 8",
              "Grade 9",
              "Grade 10",
              "Grade 11",
              "Grade 12",
              "Other",
            ].map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </label>

        <label className="full-field">
          Interested programme
          <select name="program" defaultValue="">
            <option value="">Choose a programme</option>
            <option>Complete School Tuition</option>
            <option>LingoVerse – English, Hindi & French</option>
            <option>Qalam – Arabic</option>
            <option>STEMVision</option>
            <option>Not sure yet</option>
          </select>
        </label>

        {demo && (
          <label className="full-field">
            Preferred time to contact
            <input
              name="preferred_time"
              placeholder="e.g. Weekday evening (your local time)"
            />
          </label>
        )}

        {!demo && (
          <label className="full-field">
            Your message
            <textarea
              name="message"
              rows={4}
              maxLength={1500}
              placeholder="Tell us what you are looking for..."
            />
          </label>
        )}
      </div>

      <label className="consent">
        <input type="checkbox" name="consent" required />
        <span>I agree that EMERGIO Education may contact me about this enquiry.</span>
      </label>

      <motion.button
        className="button button-lime form-submit"
        type="submit"
        disabled={busy}
        whileHover={prefersReduced || busy ? {} : { y: -2 }}
        whileTap={prefersReduced || busy ? {} : { scale: 0.98 }}
      >
        <span>{busy ? "Sending..." : demo ? "Request a demo class" : "Send enquiry"}</span>
        <Send size={17} />
      </motion.button>

      {status && (
        <p className="form-status" role="status">
          {status}
        </p>
      )}

      {!supabaseConfigured && (
        <p className="form-note">
          Website preview mode: connect Supabase credentials to activate online submissions.
        </p>
      )}
    </form>
  );
}

function Contact() {
  const [tab, setTab] = useState<"enquiry" | "demo">("enquiry");
  const prefersReduced = usePrefersReducedMotion();

  return (
    <>
      <PageHero
        eyebrow="WE'D LOVE TO HEAR FROM YOU"
        title="Let's make learning happen."
        desc="Have a question about a programme or want to explore a demo class? Get in touch with the EMERGIO team."
      />

      <section className="section contact-section">
        <div className="container contact-grid">
          <div>
            <ScrollReveal direction="up" distance={20}>
              <span className="eyebrow eyebrow-green">CONTACT EMERGIO</span>
              <h2>
                Every great learning journey starts with a <em>conversation.</em>
              </h2>
              <p className="lead">
                Reach out to ask about programmes, availability and learning options.
              </p>
            </ScrollReveal>

            <StaggerContainer stagger={0.09} className="contact-methods">
              <StaggerItem direction="up" distance={14}>
                <a href={`tel:${PHONE.replace(/\s+/g, "")}`} className="contact-method-link">
                  <span>
                    <Phone />
                  </span>
                  <div>
                    <small>Call / WhatsApp</small>
                    <strong>{PHONE}</strong>
                  </div>
                </a>
              </StaggerItem>

              <StaggerItem direction="up" distance={14}>
                <a href={`mailto:${EMAIL}`} className="contact-method-link">
                  <span>
                    <Mail />
                  </span>
                  <div>
                    <small>Email us</small>
                    <strong>{EMAIL}</strong>
                  </div>
                </a>
              </StaggerItem>

              <StaggerItem direction="up" distance={14}>
                <a
                  href={INSTA}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-method-link"
                >
                  <span>
                    <Instagram />
                  </span>
                  <div>
                    <small>Follow us</small>
                    <strong>@emergio_education</strong>
                  </div>
                </a>
              </StaggerItem>
            </StaggerContainer>

            <motion.div
              whileHover={prefersReduced ? {} : { y: -2 }}
              whileTap={prefersReduced ? {} : { scale: 0.98 }}
              style={{ display: "inline-block" }}
            >
              <a
                className="button button-dark whatsapp-button"
                href={waLink}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={18} />
                <span>Chat on WhatsApp</span>
              </a>
            </motion.div>
          </div>

          <ScrollReveal direction="left" distance={20} delay={0.15}>
            <div className="form-card" id="demo">
              <div className="form-tabs">
                <button
                  className={tab === "enquiry" ? "active" : ""}
                  onClick={() => setTab("enquiry")}
                  type="button"
                >
                  General enquiry
                </button>
                <button
                  className={tab === "demo" ? "active" : ""}
                  onClick={() => setTab("demo")}
                  type="button"
                >
                  Book a demo
                </button>
              </div>

              <h3>{tab === "demo" ? "Request a demo class" : "Send us an enquiry"}</h3>
              <p>Share a few details and our team can get back to you.</p>

              <ContactForm key={tab} demo={tab === "demo"} />
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

function Legal({ terms = false }: { terms?: boolean }) {
  return (
    <>
      <PageHero
        eyebrow="EMERGIO EDUCATION"
        title={terms ? "Terms and conditions" : "Privacy policy"}
        desc="Information about using the EMERGIO Education website."
      />
      <section className="section">
        <div className="container legal-copy">
          <ScrollReveal direction="up" distance={20}>
            <h2>{terms ? "Website use" : "Your information"}</h2>
            <p>
              {terms
                ? "Website content is provided for general information about EMERGIO Education and its programmes. Programme availability, schedules and details should be confirmed directly with the academy."
                : "Information submitted through enquiry and demo forms is intended to help EMERGIO Education respond to your request. Do not submit sensitive personal information through this website."}
            </p>
            <p>
              For questions, contact <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
            </p>
            <p className="form-note">
              This is a starter policy draft and should be reviewed and approved by the academy before launch.
            </p>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

function NotFound() {
  const prefersReduced = usePrefersReducedMotion();

  return (
    <section className="not-found">
      <div>
        <ScrollReveal direction="up" distance={20}>
          <span className="eyebrow eyebrow-green">404 · PAGE NOT FOUND</span>
          <h1>Looks like this page took a different path.</h1>
          <p>Let's get you back to discovering EMERGIO.</p>
          <motion.div
            whileHover={prefersReduced ? {} : { y: -2 }}
            whileTap={prefersReduced ? {} : { scale: 0.98 }}
            style={{ display: "inline-block" }}
          >
            <Link className="button button-lime" to="/">
              <span>Back to home</span>
              <ArrowRight size={17} />
            </Link>
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export default function App() {
  const location = useLocation();
  const prefersReduced = usePrefersReducedMotion();

  return (
    <>
      <ScrollToTop />
      <Header />
      <main id="main-content">
        <PageTransition>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/programs" element={<Programs />} />
            <Route
              path="/programs/school-tuition"
              element={<ProgramDetail slug="school-tuition" />}
            />
            <Route
              path="/programs/language-mastery"
              element={<ProgramDetail slug="language-mastery" />}
            />
            <Route
              path="/programs/stemvision"
              element={<ProgramDetail slug="stemvision" />}
            />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Legal />} />
            <Route path="/terms" element={<Legal terms />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </PageTransition>
      </main>
      <Footer />

      <motion.a
        className="floating-whatsapp"
        href={waLink}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with EMERGIO on WhatsApp"
        whileHover={prefersReduced ? {} : { scale: 1.08 }}
        whileTap={prefersReduced ? {} : { scale: 0.94 }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.8 }}
      >
        <MessageCircle />
      </motion.a>
    </>
  );
}
