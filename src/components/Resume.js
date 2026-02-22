// src/components/Resume.js
import React from "react";
import { motion } from "framer-motion";

export default function Resume() {
  return (
    <motion.section
      className="section"
      id="resume"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="gradient-text">Resume</h2>
      <h3>Education</h3>
      <p>Bachelor of Computer Science – IQRA University</p>

      <h3>Skills</h3>
      <ul className="skills">
        {["HTML", "CSS", "JavaScript", "Java", "C", "C++"].map((skill, i) => (
          <motion.li
            key={i}
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            {skill}
          </motion.li>
        ))}
      </ul>
    </motion.section>
  );
}
