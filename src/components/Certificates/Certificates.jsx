
import { useEffect, useState } from "react";
import {
  motion,
  useAnimation,
  useReducedMotion,
} from "framer-motion";

import {
  FaCertificate,
  FaChevronLeft,
  FaChevronRight,
  FaExternalLinkAlt,
} from "react-icons/fa";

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

/* STACK CARD */

function CertificateCard({
  certificate,
  position,
  onSwipe,
  onView,
  reduceMotion,
}) {
  const controls = useAnimation();
  const isTop = position === 0;

  useEffect(() => {
    controls.set({
      x: 0,
      y: position * 13,
      scale: 1 - position * 0.055,
      rotate: position === 0 ? 0 : position % 2 ? 3 : -3,
      opacity: 1,
    });
  }, [position, controls]);

  const handleDragEnd = async (_, info) => {
    const threshold = 100;

    if (
      info.offset.x > threshold ||
      info.offset.x < -threshold ||
      Math.abs(info.velocity.x) > 600
    ) {
      const direction =
        info.offset.x > 0 || info.velocity.x > 0 ? 1 : -1;

      await controls.start({
        x: direction * 650,
        rotate: direction * 20,
        opacity: 0,
        transition: {
          duration: reduceMotion ? 0 : 0.25,
        },
      });

      onSwipe();
    } else {
      controls.start({
        x: 0,
        rotate: 0,
        transition: {
          type: "spring",
          stiffness: 350,
          damping: 25,
        },
      });
    }
  };

  return (
    <motion.article
      className={`stack-certificate-card ${
        isTop ? "stack-card-top" : "stack-card-back"
      }`}
      style={{
        zIndex: 10 - position,
        pointerEvents: isTop ? "auto" : "none",
      }}
      animate={
        isTop
          ? controls
          : {
              x: 0,
              y: position * 13,
              scale: 1 - position * 0.055,
              rotate: position % 2 ? 3 : -3,
              opacity: 1 - position * 0.12,
            }
      }
      drag={isTop && !reduceMotion ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.8}
      onDragEnd={isTop ? handleDragEnd : undefined}
      whileDrag={{
        scale: 1.02,
        cursor: "grabbing",
      }}
    >
      <div className="stack-card-topline">
        <span className="stack-card-number">
          <FaCertificate />
          CERTIFICATE {certificate.id}
        </span>

        <span className="stack-card-category">
          {certificate.category}
        </span>
      </div>

      <div className="stack-card-image">
        <img
          src={certificate.image}
          alt={`${certificate.title} certificate`}
          draggable="false"
        />
      </div>

      <div className="stack-card-content">
        <h3>{certificate.title}</h3>

        <h4>{certificate.organization}</h4>

        <p>{certificate.description}</p>

        <button
          type="button"
          className="stack-view-button"
          onClick={() => onView(certificate)}
        >
          View Certificate
          <FaExternalLinkAlt />
        </button>
      </div>
    </motion.article>
  );
}

/* MAIN CERTIFICATES COMPONENT */

export default function Certificates() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedCertificate, setSelectedCertificate] =
    useState(null);

  const reduceMotion = useReducedMotion();

  const total = certificates.length;

  const nextCertificate = () => {
    setCurrentIndex((current) => (current + 1) % total);
  };

  const previousCertificate = () => {
    setCurrentIndex((current) => (current - 1 + total) % total);
  };

  const visibleCards = Array.from(
    { length: Math.min(3, total) },
    (_, position) => {
      const index = (currentIndex + position) % total;

      return {
        certificate: certificates[index],
        position,
      };
    }
  );

  return (
    <section className="certificates" id="certificates">
      <div className="certificates-container">

        {/* Heading */}

        <motion.div
          className="certificates-heading"
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          
          <h2>
            Certificates
          </h2>

          <span className="certificates-subtitle">
            MY ACHIEVEMENTS
          </span>

        </motion.div>

        {/* Swipeable Card Stack */}

        <div className="certificate-stack-area">

          <div
            className="certificate-stack"
            aria-label="Swipeable certificate gallery"
          >
            {visibleCards
              .slice()
              .reverse()
              .map(({ certificate, position }) => (
                <CertificateCard
                  key={certificate.id}
                  certificate={certificate}
                  position={position}
                  onSwipe={nextCertificate}
                  onView={setSelectedCertificate}
                  reduceMotion={reduceMotion}
                />
              ))}
          </div>

          {/* Navigation */}

          <div className="stack-controls">

            <button
              type="button"
              className="stack-arrow"
              onClick={previousCertificate}
              aria-label="Previous certificate"
            >
              <FaChevronLeft />
            </button>

            <div className="stack-pagination">
              {certificates.map((certificate, index) => (
                <button
                  key={certificate.id}
                  type="button"
                  className={`stack-dot ${
                    currentIndex === index ? "active" : ""
                  }`}
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Show certificate ${certificate.id}`}
                  aria-current={
                    currentIndex === index ? "true" : undefined
                  }
                />
              ))}
            </div>

            <button
              type="button"
              className="stack-arrow"
              onClick={nextCertificate}
              aria-label="Next certificate"
            >
              <FaChevronRight />
            </button>

          </div>

        </div>
      </div>

      {/* Certificate Preview Modal */}

      {selectedCertificate && (
        <div
          className="certificate-modal"
          onClick={() => setSelectedCertificate(null)}
        >
          <div
            className="certificate-modal-content"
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

            <h3>{selectedCertificate.title}</h3>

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
              <FaExternalLinkAlt />
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
