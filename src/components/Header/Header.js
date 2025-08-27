import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import "./Header.css";

const menuVariants = {
  closed: { right: "-100%" },
  open: {
    right: 0,
    transition: { type: "spring", stiffness: 200, damping: 30 },
  },
};

const navLinks = [
  { href: "#about", label: "Acerca de" },
  { href: "#projects", label: "Proyectos" },
  { href: "#skills", label: "Habilidades" },
  { href: "#contact", label: "Contacto" },
];

const Hamburger = ({ isOpen, toggle }) => (
  <motion.div
    className={`menu-btn`}
    onClick={toggle}
    aria-label="Toggle menu"
    initial={false}
    animate={isOpen ? "open" : "closed"}
    tabIndex={0}
    style={{ outline: "none" }}
  >
    <motion.span
      className="menu-bar"
      variants={{
        closed: { rotate: 0, y: 0 },
        open: { rotate: 45, y: 8 },
      }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
    />
    <motion.span
      className="menu-bar"
      variants={{
        closed: { opacity: 1 },
        open: { opacity: 0 },
      }}
      transition={{ duration: 0.2 }}
    />
    <motion.span
      className="menu-bar"
      variants={{
        closed: { rotate: 0, y: 0 },
        open: { rotate: -45, y: -8 },
      }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
    />
  </motion.div>
);

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleLinkClick = () => setIsOpen(false);

  return (
    <header className="header">
      <div className="container">
        <motion.div
          className="logo"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <Link to="/">BolivianProgrammer</Link>
        </motion.div>

        <nav className="nav desktop-nav">
          <ul className="nav-links">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <motion.a
                  href={href}
                  whileHover={{ color: "#0088ff" }}
                  tabIndex={0}
                >
                  {label}
                </motion.a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mobile-menu">
          <Hamburger isOpen={isOpen} toggle={() => setIsOpen((o) => !o)} />
          <AnimatePresence>
            {isOpen && (
              <motion.nav
                className="nav mobile-nav"
                initial="closed"
                animate="open"
                exit="closed"
                variants={menuVariants}
              >
                <ul className="nav-links">
                  {navLinks.map(({ href, label }) => (
                    <li key={href}>
                      <motion.a
                        href={href}
                        whileHover={{ color: "#0088ff" }}
                        onClick={handleLinkClick}
                        tabIndex={0}
                      >
                        {label}
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};

export default Header;
