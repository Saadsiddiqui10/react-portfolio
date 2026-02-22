// src/components/Projects.js
import React from "react";
import { motion } from "framer-motion";

const projects = [
  { title: "Software Company Showcace", link: "https://saadsiddiqui10.github.io/react-softco/", desc: "A modern, responsive software company website built using React." },
  { title: "MIPS Calculator", desc: "Calculator built using MIPS Assembly" },
  { title: "Grocery Billing System", desc: "Java OOP-based application" },
  { title: "Smart Blood Group System", link: "https://github.com/Saadsiddiqui10/-Smart-Blood-Group-Management-System", desc: "JavaFX · File Handling" }
];

export default function Projects() {
  return (
    <motion.section
      className="section"
      id="projects"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="gradient-text">Projects</h2>
      <div className="projects-grid">
        {projects.map((p, i) => (
          <motion.div
            key={i}
            className="project-card"
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(99,102,241,0.3)" }}
          >
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            {p.link && (
              <a href={p.link} className="button-18" target="_blank" rel="noreferrer">
                {p.title === "Portfolio Website" ? "Live Demo" : "View Website"}
              </a>
            )}
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
