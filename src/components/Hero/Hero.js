import React from "react";
import { motion } from "framer-motion";
import "./Hero.css";
import profileImg from "../../assets/selfiePortf.jpg";

const Hero = () => (
  <section className="hero">
    <motion.div
      className="hero-content"
      initial={{ opacity: 0, x: -60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <h1>
        <motion.span
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15, duration: 0.7 }}
        >
          Que tal, yo soy{" "}
          <motion.span
            className="highlight"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          >
            BolivianProgrammer
          </motion.span>
        </motion.span>
      </h1>
      <motion.h2
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3, duration: 0.7 }}
      >
        Fullstack Developer
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.6 }}
      >
        Desarollo aplicaciones con mucha pasion para poder hace de nuestro{" "}
        entorno digital un lugar mas accesible y amigable.
      </motion.p>
      <div className="hero-buttons">
        <motion.a
          whileHover={{ scale: 1.06, boxShadow: "0 4px 16px #0088ff33" }}
          whileTap={{ scale: 0.94 }}
          href="#projects"
          className="btn primary-btn"
        >
          Ver mi trabajo
        </motion.a>
        <motion.a
          whileHover={{ scale: 1.06, boxShadow: "0 4px 16px #0088ff33" }}
          whileTap={{ scale: 0.94 }}
          href="#contact"
          className="btn secondary-btn"
        >
          Contactame
        </motion.a>
      </div>
    </motion.div>
    <motion.div
      className="hero-image"
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
    >
      <motion.div
        className="profile-img-placeholder"
        whileHover={{ scale: 1.05, boxShadow: "0 8px 32px #0088ff22" }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
      >
        <img src={profileImg} className="profile-img" alt="Profile" />
      </motion.div>
    </motion.div>
  </section>
);

export default Hero;
