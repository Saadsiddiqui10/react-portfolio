// src/components/About.js
import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section
      className="section"
      id="about"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="gradient-text">About Me</h2>
      <p>
        I am a Computer Science student passionate about modern web development.
        I enjoy building clean, responsive websites and continuously improving my skills.
      </p>
    </motion.section>
  );
}

