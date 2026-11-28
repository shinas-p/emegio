import { useRef } from "react";
import { Link } from "react-router-dom";
import { Instagram, Mail, MessageCircle, Phone } from "lucide-react";
import { Logo } from "./Header";
import { useGSAP, gsap, isReducedMotion } from "../animations/gsap-config";

const PHONE = "+91 79070 32058";
const EMAIL = "emergioeducation@gmail.com";
const INSTA = "https://www.instagram.com/emergio_education/";
const waLink = `https://wa.me/917907032058?text=${encodeURIComponent(
  "Hello EMERGIO Education, I would like to know more about your programmes."
)}`;

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (isReducedMotion() || !footerRef.current) return;

      gsap.from(".footer-grid > div", {
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 90%",
          once: true,
        },
        opacity: 0,
        y: 25,
        duration: 0.65,
        stagger: 0.1,
        ease: "power2.out",
      });
    },
    { scope: footerRef }
  );

  return (
    <footer className="footer" ref={footerRef}>
      <div className="container footer-grid">
        <div>
          <Logo light />
          <p className="footer-intro">
            Emerge. Educate. Empower. Personalised online learning for school tuition, language mastery and STEM innovation.
          </p>
          <div className="socials">
            <a href={INSTA} target="_blank" rel="noreferrer" aria-label="Instagram">
              <Instagram />
            </a>
            <a href={`mailto:${EMAIL}`} aria-label="Email">
              <Mail />
            </a>
            <a href={waLink} target="_blank" rel="noreferrer" aria-label="WhatsApp">
              <MessageCircle />
            </a>
          </div>
        </div>
        <div>
          <h4>Explore</h4>
          <Link to="/about">About us</Link>
          <Link to="/programs">Programmes</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h4>Programmes</h4>
          <Link to="/programs/school-tuition">School Tuition</Link>
          <Link to="/programs/language-mastery">Language Mastery</Link>
          <Link to="/programs/stemvision">STEMVision</Link>
        </div>
        <div>
          <h4>Get in touch</h4>
          <a href="tel:+917907032058">
            <Phone size={15} />
            {PHONE}
          </a>
          <a href={`mailto:${EMAIL}`}>
            <Mail size={15} />
            {EMAIL}
          </a>
          <a href={INSTA} target="_blank" rel="noreferrer">
            <Instagram size={15} /> @emergio_education
          </a>
        </div>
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
