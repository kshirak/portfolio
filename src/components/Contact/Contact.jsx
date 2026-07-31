import "./Contact.css";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaFileDownload,
} from "react-icons/fa";

function Contact() {
  const form = useRef();

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus("");

    emailjs
      .sendForm(
        "service_g9x2zqb",
        "template_atg5nr6",
        form.current,
        "3SYT0XhDsrKndwTre"
      )
      .then(() => {
        setStatus("success");
        form.current.reset();
      })
      .catch((error) => {
        console.error(error);
        setStatus("error");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-heading">
        <h2>Get In Touch</h2>

        <p>
          I'm always open to discussing new opportunities, innovative
          projects, internships and collaborations. Feel free to reach out!
        </p>
      </div>

      <div className="contact-container">
        {/* Left Side */}
        <div className="contact-info">
          <h3>Let's Connect</h3>

          <p>
            Whether you have an opportunity, project idea, or simply want to
            connect, I'd love to hear from you.
          </p>

          <div className="info">
            <div className="info-item">
              <FaEnvelope />
              <span>kshira.official@gmail.com</span>
            </div>

            <div className="info-item">
              <FaPhoneAlt />
              <span>+91 8072098613</span>
            </div>

            <div className="info-item">
              <FaMapMarkerAlt />
              <span>Chennai, Tamil Nadu</span>
            </div>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/kshira06"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={28} />
            </a>

            <a
              href="https://linkedin.com/in/kshira-k"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={28} />
            </a>

            <a
              href="public/resume.pdf"
              download="Resume.pdf"
              aria-label="Download Resume"
            >
              <FaFileDownload size={28} />
            </a>
          </div>
        </div>

        {/* Right Side */}
        <form
          ref={form}
          onSubmit={sendEmail}
          className="contact-form"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            required
          />

          <textarea
            rows="6"
            name="message"
            placeholder="Write your message..."
            required
          ></textarea>

          <button type="submit" disabled={loading}>
            {loading ? "Sending..." : "Send Message"}
          </button>

          {status === "success" && (
            <p className="success-msg">
              Message sent successfully!
            </p>
          )}

          {status === "error" && (
            <p className="error-msg">
              Failed to send message. Please try again.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default Contact;