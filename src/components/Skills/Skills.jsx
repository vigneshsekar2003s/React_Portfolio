
import "./Skills.css";
import { memo } from "react";
import { motion, useReducedMotion } from "framer-motion";

import {
  FaJs,
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaGitAlt,
  FaJava,
  FaPython,
  FaCode,
} from "react-icons/fa";

import {
  SiMongodb,
  SiExpress,
  SiStreamlit,
} from "react-icons/si";

/* =========================================
   SKILL GROUPS
========================================= */

const skillGroups = [
  {
    title: "Full-Stack Development",
    skills: [
      { name: "React.js", icon: FaReact, className: "react" },
      { name: "JavaScript", icon: FaJs, className: "javascript" },
      { name: "Node.js", icon: FaNodeJs, className: "node" },
      { name: "Express.js & REST APIs", icon: SiExpress, className: "express" },
      { name: "MongoDB", icon: SiMongodb, className: "mongodb" },
      { name: "Git", icon: FaGitAlt, className: "git" },
    ],
  },
  {
    title: "AI Development & Programming",
    skills: [
      { name: "Java", icon: FaJava, className: "java" },
      { name: "Python", icon: FaPython, className: "python" },
      { name: "RAG & Semantic Search", icon: FaDatabase, className: "rag" },
      { name: "Sentence Transformers", icon: FaCode, className: "transformers" },
      { name: "FAISS", icon: FaDatabase, className: "faiss" },
      { name: "Streamlit", icon: SiStreamlit, className: "streamlit" },
    ],
  },
];

/* =========================================
   SKILLS COMPONENT
========================================= */

function Skills() {
  const reduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 25,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.45,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      className="skills"
      id="skills"
      aria-labelledby="skills-heading"
    >
      <div className="skills-container">

        {/* Section Heading */}
        <motion.h2
          id="skills-heading"
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 20,
          }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            duration: reduceMotion ? 0 : 0.5,
          }}
        >
          My Skills
        </motion.h2>

        {/* Skill Groups */}
        <div className="skills-groups">
          {skillGroups.map((group) => (
            <motion.article
              className="skills-group"
              key={group.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={containerVariants}
            >
              <h3>{group.title}</h3>

              <div className="skills-list">
                {group.skills.map(
                  ({ name, icon: Icon, className }) => (
                    <motion.div
                      className={`skill-item ${className}`}
                      key={name}
                      variants={cardVariants}
                      whileHover={
                        reduceMotion
                          ? undefined
                          : {
                              y: -5,
                              scale: 1.03,
                              transition: { duration: 0.2 },
                            }
                      }
                    >
                      <Icon
                        className="skill-icon"
                        aria-hidden="true"
                      />

                      <span>{name}</span>
                    </motion.div>
                  )
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(Skills);
