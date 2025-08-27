import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";

const SERVICE_ID = "service_lq95eyz";
const TEMPLATE_ID = "template_i628017";
const PUBLIC_KEY = "LWA3YqebsxFSwy_QD";

const Contact = () => {
  const form = useRef();
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(null);

  const sendEmail = (e) => {
    e.preventDefault();
    setSent(false);
    setError(null);
    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY).then(
      () => {
        setSent(true);
        form.current.reset();
      },
      (err) => {
        setError("Failed to send. Please try again.");
      }
    );
  };

  return (
    <section className="contact" id="contact">
      <h2>Contactame</h2>
      <form ref={form} onSubmit={sendEmail} className="contact-form">
        <input type="text" name="title" placeholder="Asunto" required />
        <input type="text" name="name" placeholder="Tu Nombre" required />
        <input type="email" name="email" placeholder="Tu Email" required />
        <textarea name="message" placeholder="Tu Mensaje" required />
        <button type="submit">Mandar mensaje</button>
        {sent && (
          <div className="form-success">Gracias! Tu mensaje fue enviado.</div>
        )}
        {error && <div className="form-error">{error}</div>}
      </form>
    </section>
  );
};

export default Contact;
