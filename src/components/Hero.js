// src/components/Hero.js
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Hero() {
  const text = "Hi, I'm Saad";
  const [displayText, setDisplayText] = useState("");

useEffect(() => {
  let index = 0;

  const interval = setInterval(() => {
    setDisplayText(text.slice(0, index + 1));
    index++;

    if (index === text.length) {
      clearInterval(interval);
    }
  }, 100);

  return () => clearInterval(interval);
}, []);

  return (
    <motion.header
      className="hero"
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      <motion.img
        src={process.env.PUBLIC_URL + "/assets/image.png"}   
        alt="Saad Siddiqui"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1 }}
        whileHover={{ scale: 1.05, rotate: -3 }}
        className="profile-img"
      />

<motion.h1 className="gradient-text">
  {displayText}
</motion.h1>


      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        Computer Science Student · Web Developer · Software Developer
      </motion.p>
    </motion.header>
  );
}
