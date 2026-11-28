import React, { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarDays, ChevronDown, Menu, X } from "lucide-react";
import { MOTION_EASE, usePrefersReducedMotion } from "./motion/MotionUtils";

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
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownTimeoutRef = useRef<number | null>(null);
  const location = useLocation();
  const prefersReduced = usePrefersReducedMotion();

  // Scroll detection for sticky navigation background transition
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
      const originalStyle = window.getComputedStyle(document.body).overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = originalStyle;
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
        if (dropdownOpen) setDropdownOpen(false);
        if (open) setOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [dropdownOpen, open]);

  // Click outside dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMouseEnter = () => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = window.setTimeout(() => {
      setDropdownOpen(false);
    }, 150);
  };

  const close = () => {
    setOpen(false);
    setDropdownOpen(false);
  };

  const mobileMenuVariants = {
    closed: {
      opacity: 0,
      y: -10,
      transition: { duration: 0.2, ease: MOTION_EASE },
    },
    open: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.28,
        ease: MOTION_EASE,
        staggerChildren: 0.05,
        delayChildren: 0.04,
      },
    },
  };

  const mobileItemVariants = {
    closed: { opacity: 0, x: -10 },
    open: { opacity: 1, x: 0, transition: { duration: 0.25, ease: MOTION_EASE } },
  };

  const isProgramsActive = location.pathname.startsWith("/programs");

  return (
    <header className={`site-header ${scrolled ? "site-header-scrolled" : ""}`}>
      <div className="container nav-wrap">
        <Logo light />

        <button
          className="menu-toggle"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Desktop Navigation */}
        <nav className="nav-links desktop-nav" aria-label="Main navigation">
          <NavLink
            onClick={close}
            to="/"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
            end
          >
            {({ isActive }) => (
              <>
                <span>Home</span>
                {isActive && (
                  <motion.span
                    className="nav-active-indicator"
                    layoutId={prefersReduced ? undefined : "navIndicator"}
                    transition={{ duration: 0.25, ease: MOTION_EASE }}
                  />
                )}
              </>
            )}
          </NavLink>

          <NavLink
            onClick={close}
            to="/about"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            {({ isActive }) => (
              <>
                <span>About</span>
                {isActive && (
                  <motion.span
                    className="nav-active-indicator"
                    layoutId={prefersReduced ? undefined : "navIndicator"}
                    transition={{ duration: 0.25, ease: MOTION_EASE }}
                  />
                )}
              </>
            )}
          </NavLink>

          {/* Programmes Dropdown */}
          <div
            className="nav-dropdown"
            ref={dropdownRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <button
              type="button"
              className={`nav-link dropdown-trigger ${isProgramsActive ? "active" : ""}`}
              onClick={() => setDropdownOpen(!dropdownOpen)}
              aria-haspopup="true"
              aria-expanded={dropdownOpen}
            >
              <span>Programmes</span>
              <motion.span
                animate={{ rotate: dropdownOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                style={{ display: "inline-flex" }}
              >
                <ChevronDown size={14} />
              </motion.span>
              {isProgramsActive && (
                <motion.span
                  className="nav-active-indicator"
                  layoutId={prefersReduced ? undefined : "navIndicator"}
                  transition={{ duration: 0.25, ease: MOTION_EASE }}
                />
              )}
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  className="dropdown-menu"
                  role="menu"
                  aria-label="Programmes list"
                  initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.2, ease: MOTION_EASE }}
                >
                  <Link
                    role="menuitem"
                    onClick={close}
                    to="/programs"
                    className="dropdown-item dropdown-overview-link"
                  >
                    All Programmes Overview
                  </Link>
                  <div className="dropdown-divider" />
                  <Link
                    role="menuitem"
                    onClick={close}
                    to="/programs/school-tuition"
                    className="dropdown-item"
                  >
                    School Tuition <span className="dropdown-badge">KG–12</span>
                  </Link>
                  <Link
                    role="menuitem"
                    onClick={close}
                    to="/programs/language-mastery"
                    className="dropdown-item"
                  >
                    Language Mastery <span className="dropdown-badge">Languages</span>
                  </Link>
                  <Link
                    role="menuitem"
                    onClick={close}
                    to="/programs/stemvision"
                    className="dropdown-item"
                  >
                    STEMVision <span className="dropdown-badge">Innovation</span>
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a href="/#experience" onClick={close} className="nav-link">
            <span>Learning Experience</span>
          </a>

          <NavLink
            onClick={close}
            to="/contact"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            {({ isActive }) => (
              <>
                <span>Contact</span>
                {isActive && (
                  <motion.span
                    className="nav-active-indicator"
                    layoutId={prefersReduced ? undefined : "navIndicator"}
                    transition={{ duration: 0.25, ease: MOTION_EASE }}
                  />
                )}
              </>
            )}
          </NavLink>

          <Link
            className="button button-lime nav-cta"
            onClick={close}
            to="/contact#demo"
          >
            <CalendarDays size={17} /> Book a Demo
          </Link>
        </nav>
      </div>

      {/* Mobile Drawer Navigation with Staggered Entrance */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            className="mobile-nav-overlay"
            initial="closed"
            animate="open"
            exit="closed"
            variants={mobileMenuVariants}
          >
            <div className="container mobile-nav-content">
              <motion.div variants={mobileItemVariants}>
                <NavLink
                  onClick={close}
                  to="/"
                  className={({ isActive }) => (isActive ? "mobile-nav-link active" : "mobile-nav-link")}
                  end
                >
                  Home
                </NavLink>
              </motion.div>

              <motion.div variants={mobileItemVariants}>
                <NavLink
                  onClick={close}
                  to="/about"
                  className={({ isActive }) => (isActive ? "mobile-nav-link active" : "mobile-nav-link")}
                >
                  About Us
                </NavLink>
              </motion.div>

              <motion.div variants={mobileItemVariants} className="mobile-dropdown-group">
                <div className="mobile-group-title">Programmes</div>
                <div className="mobile-sublinks">
                  <Link onClick={close} to="/programs">
                    All Programmes
                  </Link>
                  <Link onClick={close} to="/programs/school-tuition">
                    School Tuition (KG–12)
                  </Link>
                  <Link onClick={close} to="/programs/language-mastery">
                    Language Mastery
                  </Link>
                  <Link onClick={close} to="/programs/stemvision">
                    STEMVision
                  </Link>
                </div>
              </motion.div>

              <motion.div variants={mobileItemVariants}>
                <a href="/#experience" onClick={close} className="mobile-nav-link">
                  Learning Experience
                </a>
              </motion.div>

              <motion.div variants={mobileItemVariants}>
                <NavLink
                  onClick={close}
                  to="/contact"
                  className={({ isActive }) => (isActive ? "mobile-nav-link active" : "mobile-nav-link")}
                >
                  Contact
                </NavLink>
              </motion.div>

              <motion.div variants={mobileItemVariants} style={{ paddingTop: 10 }}>
                <Link
                  className="button button-lime mobile-nav-cta"
                  onClick={close}
                  to="/contact#demo"
                >
                  <CalendarDays size={17} /> Book a Demo Class
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
