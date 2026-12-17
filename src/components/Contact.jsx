import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
  FaPaperPlane,
} from "react-icons/fa";

import emailjs from "@emailjs/browser";
import { useRef, useState } from "react";
import "./Contact.css";

function Contact() {
  const formRef = useRef();

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    emailjs
      .sendForm(
        "service_jmwsc7j",
        "template_a4vm4fl",
        formRef.current,
        {
          publicKey: "yoi90Tw4z2tmM4DCu",
        }
      )
      .then(() => {
        setSuccess(true);
        setMessage("Message sent successfully! Thank you for contacting me.");
        formRef.current.reset();
      })
      .catch((error) => {
        console.error("EmailJS Error:", error);
        setSuccess(false);
        setMessage("Message could not be sent. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <section className="contact" id="contact">
      <h2>Contact Me</h2>

      <p className="contact-subtitle">
        Have a project or opportunity? Let's connect!
      </p>

      <div className="contact-container">

        {/* LEFT SIDE - CONTACT INFORMATION */}
        <div className="contact-info">
          <h3>Let's Connect 🚀</h3>

          <p>
            I'm always open to discussing new projects,
            internship opportunities, and collaborations.
            Feel free to contact me.
          </p>

          {/* EMAIL */}
          <div className="info-item">
            <FaEnvelope />
            <a href="mailto:coderadarsh4@gmail.com">
              coderadarsh4@gmail.com
            </a>
          </div>

          {/* PHONE */}
          {/* <div className="info-item">
            <FaPhone />
            <a href="tel:+916201773165">
              +91 6201773165
            </a>
          </div> */}


        </div>

        {/* RIGHT SIDE - CONTACT FORM */}
        <form
          className="contact-form"
          ref={formRef}
          onSubmit={sendEmail}
        >
          <input
            type="text"
            name="from_name"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            name="from_email"
            placeholder="Your Email"
            required
          />

          <textarea
            name="message"
            rows="6"
            placeholder="Your Message"
            required
          ></textarea>

          <button type="submit" disabled={loading}>
            {loading ? "Sending..." : "Send Message"}
            <FaPaperPlane />
          </button>

          {message && (
            <p
              className={`form-message ${success ? "success" : "error"
                }`}
            >
              {message}
            </p>
          )}
        </form>

      </div>
    </section>
  );
}

export default Contact;
