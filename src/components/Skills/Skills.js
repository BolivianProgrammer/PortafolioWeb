import React from "react";
import { motion } from "framer-motion";
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaNodeJs,
  FaGitAlt,
  FaPython,
} from "react-icons/fa";
import "./Skills.css";

const skills = [
  { name: "React", icon: <FaReact color="#61dafb" /> },
  { name: "JavaScript", icon: <FaJs color="#f7df1e" /> },
  { name: "HTML5", icon: <FaHtml5 color="#e34c26" /> },
  { name: "CSS3", icon: <FaCss3Alt color="#264de4" /> },
  { name: "Node.js", icon: <FaNodeJs color="#3c873a" /> },
  { name: "Git", icon: <FaGitAlt color="#f14e32" /> },
  { name: "Python", icon: <FaPython color="#3776ab" /> },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const Skills = () => (
  <motion.section
    id="skills"
    className="skills"
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7, ease: "easeOut" }}
    viewport={{ once: true, amount: 0.2 }}
  >
    <motion.h2
      initial={{ opacity: 0, y: -20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      Skills
    </motion.h2>
    <motion.div
      className="skills-grid"
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
    >
      {skills.map((skill) => (
        <motion.div
          className="skill-card"
          key={skill.name}
          variants={cardVariants}
          whileHover={{
            scale: 1.09,
            boxShadow: "0 6px 24px #0088ff22",
          }}
        >
          <motion.div
            className="skill-icon"
            animate={{ rotate: [0, 12, -9, 0] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          >
            {skill.icon}
          </motion.div>
          <span>{skill.name}</span>
        </motion.div>
      ))}
    </motion.div>
  </motion.section>
);

export default Skills;
