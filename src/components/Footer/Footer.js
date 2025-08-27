import React from "react";
import { FaFacebookF, FaInstagram, FaTwitch, FaTiktok } from "react-icons/fa6";
import "./Footer.css";

const Footer = () => (
  <footer className="footer">
    <div className="footer-socials">
      <a
        href="https://www.facebook.com/tyler.james.wilson.2025/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
      >
        <FaFacebookF />
      </a>
      <a
        href="https://www.instagram.com/bolivian_refugee/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
      >
        <FaInstagram />
      </a>
      <a
        href="https://www.twitch.tv/bolivian_kid"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Twitch"
      >
        <FaTwitch />
      </a>
      <a
        href="https://www.tiktok.com/@bolivian_surfer"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="TikTok"
      >
        <FaTiktok />
      </a>
    </div>
    <p className="footer-copy">
      &copy; {new Date().getFullYear()} Tyler Wilson. Derechos al tio.
    </p>
  </footer>
);

export default Footer;
