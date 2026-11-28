import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Instagram, Mail, MessageCircle, Phone } from "lucide-react";
import { Logo } from "./Header";
import { StaggerContainer, StaggerItem, usePrefersReducedMotion } from "./motion/MotionUtils";

const PHONE = "+91 79070 32058";
const EMAIL = "emergioeducation@gmail.com";
const INSTA = "https://www.instagram.com/emergio_education/";
const waLink = `https://wa.me/917907032058?text=${encodeURIComponent(
  "Hello EMERGIO Education, I would like to know more about your programmes."
)}`;

export function Footer() {
  const prefersReduced = usePrefersReducedMotion();

  return (
    <footer className="footer">
      <div className="container">
        <StaggerContainer stagger={0.1} className="footer-grid">
          {/* Column 1: Brand & intro */}
          <StaggerItem direction="up" distance={20}>
            <Logo light />
            <p className="footer-intro">
              Emerge. Educate. Empower. Personalised online learning for school tuition, language mastery and STEM innovation.
            </p>
            <div className="socials">
              <motion.a
                href={INSTA}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                whileHover={prefersReduced ? {} : { y: -3, borderColor: "var(--lime)", color: "var(--lime)" }}
                transition={{ duration: 0.2 }}
              >
                <Instagram size={17} />
              </motion.a>
              <motion.a
                href={`mailto:${EMAIL}`}
                aria-label="Email"
                whileHover={prefersReduced ? {} : { y: -3, borderColor: "var(--lime)", color: "var(--lime)" }}
                transition={{ duration: 0.2 }}
              >
                <Mail size={17} />
              </motion.a>
              <motion.a
                href={waLink}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                whileHover={prefersReduced ? {} : { y: -3, borderColor: "var(--lime)", color: "var(--lime)" }}
                transition={{ duration: 0.2 }}
              >
                <MessageCircle size={17} />
              </motion.a>
            </div>
          </StaggerItem>

          {/* Column 2: Explore */}
          <StaggerItem direction="up" distance={20}>
            <h4>Explore</h4>
            <Link to="/about" className="footer-link">
              About us
            </Link>
            <Link to="/programs" className="footer-link">
              Programmes
            </Link>
            <Link to="/contact" className="footer-link">
              Contact
            </Link>
          </StaggerItem>

          {/* Column 3: Programmes */}
          <StaggerItem direction="up" distance={20}>
            <h4>Programmes</h4>
            <Link to="/programs/school-tuition" className="footer-link">
              School Tuition
            </Link>
            <Link to="/programs/language-mastery" className="footer-link">
              Language Mastery
            </Link>
            <Link to="/programs/stemvision" className="footer-link">
              STEMVision
            </Link>
          </StaggerItem>

          {/* Column 4: Get in touch */}
          <StaggerItem direction="up" distance={20}>
            <h4>Get in touch</h4>
            <a href="tel:+917907032058" className="footer-link">
              <Phone size={15} />
              <span>{PHONE}</span>
            </a>
            <a href={`mailto:${EMAIL}`} className="footer-link">
              <Mail size={15} />
              <span>{EMAIL}</span>
            </a>
            <a href={INSTA} target="_blank" rel="noreferrer" className="footer-link">
              <Instagram size={15} />
              <span>@emergio_education</span>
            </a>
          </StaggerItem>
        </StaggerContainer>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} EMERGIO Education. All rights reserved.</span>
        <div>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
