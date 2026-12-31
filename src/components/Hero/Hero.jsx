
import "./Hero.css";
import { memo, useEffect, useRef } from "react";
import { motion } from "framer-motion";

import {
  FaGithub,
  FaLinkedin,
  FaDownload,
} from "react-icons/fa";

import ProfileTechFrame from "./ProfileTechFrame";

/* =========================================
   HERO TYPED ROLES
========================================= */

const roles = [
  "AI Developer",
  "Full Stack Developer",
  "React Developer",
  "Web Application Developer",
  "AI & ML Enthusiast",
];

/* =========================================
   HERO COMPONENT
========================================= */

function Hero() {
  const typedRef = useRef(null);

  /* =========================================
     TYPED.JS INITIALIZATION
  ========================================= */

  useEffect(() => {
    let typed;
    let cancelled = false;
    let timeoutId;
    let idleId;

    async function initTyped() {
      try {
        const { default: Typed } = await import("typed.js");

        if (cancelled || !typedRef.current) return;

        typed = new Typed(typedRef.current, {
          strings: roles,
          typeSpeed: 60,
          backSpeed: 35,
          backDelay: 1600,
          loop: true,
          showCursor: true,
          cursorChar: "|",
        });
      } catch (error) {
        console.error("Unable to load Typed.js:", error);
      }
    }

    const supportsIdleCallback =
      typeof window.requestIdleCallback === "function";

    if (supportsIdleCallback) {
      idleId = window.requestIdleCallback(initTyped, {
        timeout: 2000,
      });
    } else {
      timeoutId = window.setTimeout(initTyped, 1000);
    }

    return () => {
      cancelled = true;

      if (idleId !== undefined) {
        window.cancelIdleCallback?.(idleId);
      }

      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
      }

      typed?.destroy();
    };
  }, []);

  /* =========================================
     HERO UI
  ========================================= */

  return (
    <section className="hero" id="home">

      {/* =====================================
          LEFT CONTENT
      ===================================== */}

      <motion.div
        className="hero-left"
        initial={{ x: -60, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{
          duration: 0.25,
          ease: "easeOut",
        }}
      >

        {/* Welcome Tag */}

        <span className="hero-tag">
          👋 Welcome to my Portfolio
        </span>

        {/* Main Heading */}

        <h1 id="hero-heading">
          I'm <span>Vignesh Sekar</span>
        </h1>

        {/* Typed Role */}

        <h2>
          <span ref={typedRef}>
            Full Stack Developer
          </span>
        </h2>

        {/* Description */}

        <p className="description">
          Passionate Full Stack Developer building modern web
          applications with clean UI, responsive design, and seamless
          user experiences.
        </p>

        {/* Action Buttons */}

        <div className="hero-buttons">

          <a
            href="/Vignesh_Technical_Resume.pdf"
            download
          >
            <FaDownload aria-hidden="true" />
            Resume
          </a>

          <a
            href="#contact"
            className="hire-btn"
          >
            💼 Hire
          </a>

        </div>

        {/* Social Links */}

        <div className="hero-socials">

          <a
            href="https://github.com/vigneshsekar2003s"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Vignesh Sekar on GitHub"
          >
            <FaGithub aria-hidden="true" />
            <span>GitHub</span>
          </a>

          <span
            className="social-divider"
            aria-hidden="true"
          />

          <a
            href="https://www.linkedin.com/in/vignesh-sekar-s"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Vignesh Sekar on LinkedIn"
          >
            <FaLinkedin aria-hidden="true" />
            <span>LinkedIn</span>
          </a>

        </div>

      </motion.div>

      {/* =====================================
          RIGHT PROFILE IMAGE + TECH FRAME
      ===================================== */}

      <div className="hero-right">

        <div className="profile-tech-frame">

          {/* Futuristic Cyan Circuit Design */}

          <ProfileTechFrame />

          {/* Profile Image */}

          <div className="image-circle">

            <img
              src="/profile-vignesh-sekar.webp"
              alt="Vignesh Sekar"
              width="420"
              height="420"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />

          </div>

        </div>

      </div>

    </section>
  );
}

/* =========================================
   EXPORT
========================================= */

export default memo(Hero);
