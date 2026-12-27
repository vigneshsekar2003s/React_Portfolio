
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

import SchedulingApp from "../../assets/projects/ST_Scheduling.webp";
import CRM from "../../assets/projects/CRM_Project.webp";
import ResumeAnalyzer from "../../assets/projects/AI-Resume_Analyzer.webp";
import ExpenseTracker from "../../assets/projects/Expense-Tracker.webp";
import DocumentationGenerator from "../../assets/projects/AI-Document_Rag.webp";

import "./Projects.css";

/* =========================================
   PROJECT DATA
========================================= */

const projects = [
  {
    number: "01",
    title: "Smart-Time Scheduling App",
    image: SchedulingApp,
    description:
      "A responsive time scheduling application built with React and modern UI design.",
    technologies: [
      "React",
      "Tailwind CSS",
      "MongoDB",
      "Express.js",
      "Framer Motion",
    ],
    github:
      "https://github.com/vigneshsekar2003s/SmartTime_client",
  },
  {
    number: "02",
    title: "Customer Relationship Management App",
    image: CRM,
    description:
      "CRM application for managing customer interactions and relationships.",
    technologies: [
      "React",
      "Node.js",
      "MongoDB",
      "Tailwind CSS",
      "REST APIs",
    ],
    github:
      "https://github.com/vigneshsekar2003s/CRM_Frontend",
  },
  {
    number: "03",
    title: "AI Resume RAG Analyzer",
    image: ResumeAnalyzer,
    description:
      "An AI-powered resume analyzer that evaluates resumes and provides insights using RAG technology.",
    technologies: [
      "Python",
      "Streamlit",
      "RAG",
      "Sentence Transformers",
      "Groq API",
    ],
    github:
      "https://github.com/vigneshsekar2003s/AI-Resume---RAG-Analyzer-",
  },
  {
    number: "04",
    title: "Expense Tracker App",
    image: ExpenseTracker,
    description:
      "A simple expense tracking application for managing and monitoring personal expenses.",
    technologies: [
      "React",
      "MongoDB",
      "Express.js",
      "Chart.js",
      "REST APIs",
    ],
    github:
      "https://github.com/vigneshsekar2003s/Frontend_ExpenseApp",
  },
  {
    number: "05",
    title: "AI Documentation Generator",
    image: DocumentationGenerator,
    description:
      "An AI-powered documentation generator that creates useful documentation with RAG technology.",
    technologies: [
      "Python",
      "RAG",
      "Transformers",
      "Groq API",
      "Streamlit",
    ],
    github:
      "https://github.com/vigneshsekar2003s/Rag-chatbot",
  },
];

/* =========================================
   PROJECT CARD
========================================= */

function ProjectCard({ project, index }) {
  const angle = index * 72;

  return (
    <article
      className="carousel-project-card"
      style={{
        "--card-angle": `${angle}deg`,
      }}
    >
      <div className="cube-project-image">
        <img
          src={project.image}
          alt={`${project.title} project preview`}
          loading={index === 0 ? "eager" : "lazy"}
          draggable="false"
        />

        <span className="cube-project-number">
          PROJECT {project.number}
        </span>
      </div>

      <div className="cube-project-content">
        <h3>{project.title}</h3>

        <p>{project.description}</p>

        <div className="cube-project-tech">
          {project.technologies.map((technology) => (
            <span key={technology}>
              {technology}
            </span>
          ))}
        </div>

        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="cube-project-github"
          aria-label={`View ${project.title} source code on GitHub`}
        >
          View Source
        </a>
      </div>
    </article>
  );
}

/* =========================================
   MAIN PROJECTS COMPONENT
========================================= */

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const totalProjects = projects.length;
  const rotationAngle = 360 / totalProjects;
  const reduceMotion = useReducedMotion();
  /* NEXT */

  const nextProject = () => {
    setActiveIndex((current) => (current + 1) % totalProjects);
  };

  /* PREVIOUS */

  const previousProject = () => {
    setActiveIndex(
      (current) =>
        (current - 1 + totalProjects) % totalProjects
    );
  };

  /* SELECT */

  const selectProject = (index) => {
    setActiveIndex(index);
  };

  /* AUTOMATIC ROTATION */

  useEffect(() => {
    if (isPaused || reduceMotion) return;

    const interval = setInterval(() => {
      setActiveIndex(
        (current) => (current + 1) % totalProjects
      );
    }, 4500);

    return () => clearInterval(interval);
  }, [isPaused, reduceMotion, totalProjects]);

  /* ROTATE THE CAROUSEL */

  const carouselRotation = -activeIndex * rotationAngle;

  return (
    <section className="projects" 
    id="projects" 
    aria-labelledby="projects-heading"
    >
      <div className="projects-container">

        {/* HEADING */}

        <div className="projects-heading">
         
          <h2 id="projects-heading">
            <span>Featured</span> Projects
          </h2>

          <p>
            Explore my projects through an interactive
            3D rotating carousel.
          </p>
        </div>

        {/* 3D CAROUSEL */}

        <div
          className="three-cube-stage"
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured projects"
          onPointerEnter={() => setIsPaused(true)}
          onPointerLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)
            ) {
              setIsPaused(false);
            }
          }}
          onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          nextProject();
        } else if (event.key === "ArrowLeft") {
          previousProject();
        }
        }}
        >
          <div className="carousel-scene">
            <div
              className="three-cube carousel-ring"
              style={{
                "--carousel-rotation": `${carouselRotation}deg`,
              }}
            >
              {projects.map((project, index) => (
                <ProjectCard
                  key={project.number}
                  project={project}
                  index={index}
                />
              ))}
            </div>
          </div>
        </div>

        {/* CONTROLS */}

        <div className="cube-controls">

          <button
            type="button"
            className="cube-arrow"
            onClick={previousProject}
            aria-label="Previous project"
          >
            &#8249;
          </button>

          <div className="cube-pagination">
            {projects.map((project, index) => (
              <button
                key={project.number}
                type="button"
                className={`cube-dot ${
                  activeIndex === index ? "active" : ""
                }`}
                onClick={() => selectProject(index)}
                aria-label={`Show project ${project.number}`}
                aria-current={
                  activeIndex === index ? "true" : undefined
                }
              />
            ))}
          </div>

          <button
            type="button"
            className="cube-arrow"
            onClick={nextProject}
            aria-label="Next project"
          >
            &#8250;
          </button>

        </div>

      </div>
    </section>
  );
}
