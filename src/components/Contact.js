// src/components/Contact.js
import React from "react";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <motion.section
      className="section"
      id="contact"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="gradient-text">Contact Me</h2>
      <div className="contact-icons">
        <motion.a href="mailto:saadsiddiquipsp@gmail.com" whileHover={{ scale: 1.2, color: "#ea4335" }}>
          <i className="fa-solid fa-envelope"></i>
        </motion.a>
        <motion.a href="https://github.com/Saadsiddiqui10" target="_blank" rel="noreferrer" whileHover={{ scale: 1.2, color: "#f8fafc" }}>
          <i className="fa-brands fa-github"></i>
        </motion.a>
        <motion.a href="https://www.linkedin.com/in/saad-siddiqui-97442a23a/" target="_blank" rel="noreferrer" whileHover={{ scale: 1.2, color: "#0a66c2" }}>
          <i className="fa-brands fa-linkedin"></i>
        </motion.a>
      </div>
    </motion.section>
  );
}
