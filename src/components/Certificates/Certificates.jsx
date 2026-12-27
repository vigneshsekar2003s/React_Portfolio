
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import WebDevelopment from "../../assets/certificates/Training_Certificate.webp";
import SpokenTutorial from "../../assets/certificates/CSS_Certificate.webp";
import Conference from "../../assets/certificates/Conference_Certificate.webp";

import "./Certificates.css";

/* =========================================
   CERTIFICATE DATA
========================================= */

const certificates = [
  {
    id: "01",
    title: "Web Development Internship",
    organization: "Krutanic Solutions",
    category: "Internship",
    description:
      "Successfully completed Full Stack Web Development training and practical development work.",
    image: WebDevelopment,
  },
  {
    id: "02",
    title: "CSS Certification",
    organization: "Spoken Tutorial - IIT Bombay",
    category: "Technical Certification",
    description:
      "Certification demonstrating knowledge and practical understanding of CSS fundamentals.",
    image: SpokenTutorial,
  },
  {
    id: "03",
    title: "Conference Certificate",
    organization: "INFO Institute",
    category: "Conference",
    description:
      "Recognition for participation in a technical conference.",
    image: Conference,
  },
];

/* =========================================
   CERTIFICATE CARD
========================================= */

function CertificateCard({
  certificate,
  index,
  onView,
  reduceMotion,
}) {
  return (
    <motion.article
      className="certificate-card"
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 30 }
      }
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.5,
        delay: reduceMotion ? 0 : index * 0.12,
      }}
    >
      <div className="certificate-image-wrapper">
        <img
          src={certificate.image}
          alt={`${certificate.title} certificate`}
          className="certificate-image"
          loading="lazy"
          draggable="false"
        />

        <span className="certificate-category">
          {certificate.category}
        </span>
      </div>

      <div className="certificate-card-content">
        <div className="certificate-issuer">
          <span>{certificate.organization}</span>
        </div>

        <h3>{certificate.title}</h3>

        <p>{certificate.description}</p>

        <button
          type="button"
          className="certificate-view-button"
          onClick={() => onView(certificate)}
        >
          View Certificate
        </button>
      </div>
    </motion.article>
  );
}

/* =========================================
   MAIN CERTIFICATES COMPONENT
========================================= */

export default function Certificates() {
  const [selectedCertificate, setSelectedCertificate] =
    useState(null);

  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!selectedCertificate) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedCertificate(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCertificate]);

  return (
    <section className="certificates" id="certificates">
      <div className="certificates-container">

        {/* Section Heading */}

        <motion.div
          className="certificates-heading"
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          <h2>Certificates</h2>
          
          <span className="certificates-subtitle">
            MY ACHIEVEMENTS
          </span>

        </motion.div>

        {/* Certificate Grid */}

        <div className="certificates-grid">
          {certificates.map((certificate, index) => (
            <CertificateCard
              key={certificate.id}
              certificate={certificate}
              index={index}
              onView={setSelectedCertificate}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>
      </div>

      {/* Certificate Preview Modal */}

      {selectedCertificate && (
        <div
          className="certificate-modal"
          onClick={() => setSelectedCertificate(null)}
          role="presentation"
        >
          <div
            className="certificate-modal-content"
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="certificate-modal-close"
              onClick={() => setSelectedCertificate(null)}
              aria-label="Close certificate preview"
            >
              &times;
            </button>

            <h3 id="certificate-modal-title">
              {selectedCertificate.title}
            </h3>

            <p className="certificate-modal-issuer">
              {selectedCertificate.organization}
            </p>

            <img
              src={selectedCertificate.image}
              alt={`${selectedCertificate.title} full certificate`}
            />

            <a
              href={selectedCertificate.image}
              target="_blank"
              rel="noopener noreferrer"
              className="certificate-open-link"
            >
              Open Full Certificate
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
