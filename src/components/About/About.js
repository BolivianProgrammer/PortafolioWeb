import React from "react";
import { motion } from "framer-motion";
import "./About.css";

const About = () => (
  <motion.section
    id="about"
    className="about"
    initial={{ opacity: 0, y: 60 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    viewport={{ once: true, amount: 0.3 }}
  >
    <div className="about-container">
      <motion.h2
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1, duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        Acerca de mi
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        Soy Tyler Wilson alias BolivianProgrammer, un desarrollador fullstack en
        proceso apasionado por la creación de aplicaciones web dinámicas y
        receptivas. Con conocimientos en bastantes areas de la informatica,
        entre estos siendo uso de bases de datos, APIs REST y frameworks
        modernos como Express y Next.js.
      </motion.p>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        Soy un chico apasionado por la tecnologia, especialmente videojuegos. Me
        gusta poder encontrar nuevas tecnologias que nos puedan ayudar para un
        desarrollo mas pleno y completo. Es mi primer portafolio asi que
        cualquier critica es bienvenida.
      </motion.p>
    </div>
  </motion.section>
);

export default About;
