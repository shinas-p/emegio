import React, { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { CalendarDays, ChevronDown, Menu, X } from "lucide-react";
import { isReducedMotion } from "../animations/gsap-config";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className={`brand ${light ? "brand-light" : ""}`} aria-label="EMERGIO Education home">
      <span className="brand-symbol">e</span>
      <span className="brand-word-wrap">
        <span className="brand-word">emergio</span>
        <small>education</small>
      </span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Sticky header background state on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

  // Close menus on route change
  useEffect(() => {
    setOpen(false);
    setDropdownOpen(false);
  }, [location.pathname, location.hash]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setDropdownOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const close = () => {
    setOpen(false);
    setDropdownOpen(false);
  };

  return (
    <header className={`site-header ${scrolled ? "site-header-scrolled" : ""}`}>
      <div className="container nav-wrap">
        <Logo light />
        <button
          className="menu-toggle"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "nav-links nav-open" : "nav-links"}>
          <NavLink onClick={close} to="/">
            Home
          </NavLink>
          <NavLink onClick={close} to="/about">
            About
          </NavLink>
          <div
            className={`nav-dropdown ${dropdownOpen ? "dropdown-open" : ""}`}
            ref={dropdownRef}
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <Link
              to="/programs"
              onClick={close}
              onFocus={() => setDropdownOpen(true)}
            >
              Programmes <ChevronDown size={14} />
            </Link>
            <div className="dropdown-menu">
              <Link onClick={close} to="/programs/school-tuition">
                School Tuition
              </Link>
              <Link onClick={close} to="/programs/language-mastery">
                Language Mastery
              </Link>
              <Link onClick={close} to="/programs/stemvision">
                STEMVision
              </Link>
            </div>
          </div>
          <a href="/#experience" onClick={close}>
            Learning Experience
          </a>
          <NavLink onClick={close} to="/contact">
            Contact
          </NavLink>
          <Link className="button button-lime nav-cta" onClick={close} to="/contact#demo">
            <CalendarDays size={17} /> Book a Demo
          </Link>
        </nav>
      </div>
    </header>
  );
}
