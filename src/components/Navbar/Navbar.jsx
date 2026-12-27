
import "./Navbar.css";
import { useState, useContext, useEffect, memo } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import {
  FaBars,
  FaTimes,
  FaMoon,
  FaSun,
  FaArrowRight,
} from "react-icons/fa";

import { ThemeContext } from "../../context/ThemeContext";

const navItems = [
  "home",
  "about",
  "skills",
  "projects",
  "certificates",
  "experience",
  "contact",
];

const formatLabel = (text) =>
  text.charAt(0).toUpperCase() + text.slice(1);

// Theme Toggle
function ThemeButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      className="theme-btn"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      type="button"
    >
      {theme === "dark" ? <FaSun /> : <FaMoon />}
    </button>
  );
}

function Navbar() {
  const [menu, setMenu] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const shouldReduceMotion = useReducedMotion();

  // Active Section Detection
  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries.filter(
          (entry) => entry.isIntersecting
        );

        if (visibleSections.length > 0) {
          const currentSection = visibleSections.reduce(
            (closest, entry) =>
              Math.abs(entry.boundingClientRect.top) <
              Math.abs(closest.boundingClientRect.top)
                ? entry
                : closest
          );

          setActiveSection(currentSection.target.id);
        }
      },
      {
        rootMargin: "-25% 0px -65% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Close Menu with Escape Key
  useEffect(() => {
    if (!menu) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenu(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [menu]);

  const closeMenu = () => setMenu(false);

  return (
    <motion.nav
      className={`navbar ${menu ? "menu-open" : ""}`}
      aria-label="Main navigation"
      initial={shouldReduceMotion ? false : { y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.4, ease: "easeOut" }}
    >
      {/* Logo */}
      <h1 className="logo">VS PORTFOLIO</h1>

      {/* Desktop Navigation */}
      <ul className="nav-links">
        {navItems.map((item) => (
          <li key={item}>
            <a
              href={`#${item}`}
              className={activeSection === item ? "active" : ""}
              aria-current={
                activeSection === item ? "location" : undefined
              }
              onClick={() => setActiveSection(item)}
            >
              {formatLabel(item)}
            </a>
          </li>
        ))}
      </ul>

      {/* Desktop Theme Toggle */}
      <ThemeButton />

      {/* Mobile Menu Toggle */}
      <button
        className="menu-icon"
        onClick={() => setMenu((prev) => !prev)}
        aria-label={menu ? "Close menu" : "Open menu"}
        aria-expanded={menu}
        aria-controls="mobile-navigation"
        type="button"
      >
        {menu ? <FaTimes /> : <FaBars />}
      </button>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {menu && (
          <motion.div
            id="mobile-navigation"
            className="mobile-menu-panel"
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, x: "100%" }
            }
            animate={{ opacity: 1, x: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, x: "100%" }
            }
            transition={{
              duration: shouldReduceMotion ? 0 : 0.35,
              ease: "easeInOut",
            }}
          >
            {/* Mobile Header */}
            <div className="mobile-menu-header">
              <div className="mobile-menu-actions">
                <ThemeButton />

                <button
                  className="mobile-close-btn"
                  onClick={closeMenu}
                  aria-label="Close navigation"
                  type="button"
                >
                  <FaTimes />
                </button>
              </div>
            </div>

            {/* Numbered Navigation */}
            <ul className="mobile-nav-links">
              {navItems.map((item, index) => (
                <li key={item}>
                  <a
                    href={`#${item}`}
                    className={
                      activeSection === item ? "active" : ""
                    }
                    aria-current={
                      activeSection === item ? "location" : undefined
                    }
                    onClick={() => {
                      setActiveSection(item);
                      closeMenu();
                    }}
                  >
                    <span className="nav-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="nav-label">
                      {formatLabel(item)}
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            {/* Contact CTA */}
            <a
              href="#contact"
              className="mobile-contact-btn"
              onClick={closeMenu}
            >
              Let's Talk <FaArrowRight />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

export default memo(Navbar);
