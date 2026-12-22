
import "./Navbar.css";
import { useState, useContext, useEffect, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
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

function Navbar() {
  const [menu, setMenu] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
  const sections = navItems
    .map((item) => document.getElementById(item))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    },
    {
      rootMargin: "-30% 0px -60% 0px",
    }
  );

  sections.forEach((section) => observer.observe(section));

  return () => observer.disconnect();
}, []);

  const { theme, toggleTheme } = useContext(ThemeContext);

  const formatLabel = (text) =>
    text.charAt(0).toUpperCase() + text.slice(1);

  const closeMenu = () => setMenu(false);

  const ThemeButton = () => (
    <button
      className="theme-btn"
      onClick={toggleTheme}
      aria-label="Toggle Theme"
      type="button"
    >
      {theme === "dark" ? <FaSun /> : <FaMoon />}
    </button>
  );

  return (
    <motion.nav
      className={`navbar ${menu ? "menu-open" : ""}`}
      aria-label="Main navigation"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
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
        type="button"
      >
        {menu ? <FaTimes /> : <FaBars />}
      </button>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {menu && (
          <motion.div
            className="mobile-menu-panel"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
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
                className={activeSection === item ? "active" : ""}
                onClick={() => {
                  setActiveSection(item);
                  setMenu(false);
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
