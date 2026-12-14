
import { motion } from "framer-motion";
import {
  Mail,
  Send,
  MapPin,
  Code2,
  ExternalLink
} from "lucide-react";
import { useState } from "react";
import "../styles/Contact.css";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio Contact from ${form.name}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );

    window.location.href =
      `mailto:YOUR_EMAIL@example.com?subject=${subject}&body=${body}`;
  };

  return (
    <section className="section contact-section">

      {/* Heading */}
      <motion.divtogether
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="section-label">GET IN TOUCH</p>

        <h1 className="section-heading">
          Let's Build Something{" "}
          <span className="gradient-text">Great.</span>
        </h1>

        <p className="contact-intro">
         Let's create. Let's innovate. Let's make an impact.
Your next big idea starts here.
        </p>
      </motion.divtogether>

      <div className="contact-layout">

        {/* Contact Information */}
        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2>Let's Talk!</h2>

          <p>
            <p>
  Driven by innovation and powered by technology, I build
  intelligent digital experiences by combining AI,
  creativity, and modern software development.
  Let's turn bold ideas into reality.
</p>
          </p>

          {/* Email */}
          <div className="contact-detail">
            <Mail size={22} />
            <div>
              <h4>Email</h4>
              <a href="mailto:YOUR_EMAIL@example.com">
                sulthanibrahimpakeer@gmail.com
              </a>
            </div>
          </div>

          {/* Location */}
          <div className="contact-detail">
            <MapPin size={22} />
            <div>
              <h4>Location</h4>
              <span>Semmancheri,Chennai-600119</span>
            </div>
          </div>

          {/* Social Links */}
          <div className="contact-socials">

            <a
              href="mailto:YOUR_EMAIL@example.com"
              aria-label="Email"
              title="Email"
            >
              <Mail size={24} />
            </a>

            <a
              href="https://github.com/YOUR_GITHUB_USERNAME"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <Code2 size={24} />
            </a>

            <a
              href="https://www.linkedin.com/in/YOUR_LINKEDIN_USERNAME"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <ExternalLink size={24} />
            </a>

          </div>

        </motion.div>

        {/* Contact Form */}
        <motion.form
          className="contact-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <label htmlFor="name">Your Name</label>

          <input
            id="name"
            type="text"
            placeholder="Enter your name"
            required
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <label htmlFor="email">Your Email</label>

          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            required
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <label htmlFor="message">Your Message</label>

          <textarea
            id="message"
            placeholder="Write your message..."
            rows={5}
            required
            value={form.message}
            onChange={(e) =>
              setForm({ ...form, message: e.target.value })
            }
          />

          <button type="submit" className="send-btn">
            Send Message <Send size={18} />
          </button>

        </motion.form>

      </div>
    </section>
  );
}

export default Contact;
