
import React, { useState } from "react";
import "./Contact.css";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let err = {};

    if (!form.name.trim()) err.name = "Name is required";
    else if (!/^[a-zA-Z ]+$/.test(form.name.trim()))
      err.name = "Enter a valid name";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      err.email = "Enter a valid email";

    if (!form.subject.trim()) err.subject = "Subject is required";

    if (form.message.trim().length < 10)
      err.message = "Message must contain at least 10 characters";

    setErrors(err);

    if (Object.keys(err).length === 0) {
      setSubmitted(true);
      setForm({ name: "", email: "", subject: "", message: "" });
    }
  };

  const fields = [
    { name: "name", label: "Full Name", placeholder: "Enter your name" },
    { name: "email", label: "Email Address", placeholder: "Enter your email" },
    { name: "subject", label: "Subject", placeholder: "What would you like to talk about?" }
  ];

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div className="contact-hero-content">
          <p className="contact-label">GET IN TOUCH</p>
          <h1>Let's Create Something <span>Beautiful Together.</span></h1>
          <p>Have a question, suggestion or idea? We'd love to hear from you.</p>
        </div>
      </section>

      <section className="contact-info-section">
        <div className="contact-info-card">
          <div className="contact-icon">✉</div>
          <h3>Email Us</h3>
          <p>hello@nestora.com</p>
          <a href="mailto:hello@nestora.com">Send an Email →</a>
        </div>

        <div className="contact-info-card">
          <div className="contact-icon">☎</div>
          <h3>Call Us</h3>
          <p>+91 XXXXX XXXXX</p>
          <a href="tel:+919876543210">Call Nestora →</a>
        </div>

        <div className="contact-info-card">
          <div className="contact-icon">⌖</div>
          <h3>Our Location</h3>
          <p>Punjab, India</p>
          <span>Visit Us →</span>
        </div>
      </section>

      <section className="contact-form-section">
        <div className="contact-form-wrapper">
          <div className="contact-form-intro">
            <p className="contact-label">SEND A MESSAGE</p>
            <h2>We'd Love To <span>Hear From You.</span></h2>
            <p>Tell us about your design ideas, feedback or questions.</p>
            <div className="contact-decoration">
              <div></div><div></div><div></div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            {fields.map((field) => (
              <div className="form-group" key={field.name}>
                <label>{field.label}</label>
                <input
                  type={field.name === "email" ? "email" : "text"}
                  name={field.name}
                  placeholder={field.placeholder}
                  value={form[field.name]}
                  onChange={handleChange}
                />
                {errors[field.name] && (
                  <small className="form-error">{errors[field.name]}</small>
                )}
              </div>
            ))}

            <div className="form-group">
              <label>Message</label>
              <textarea
                name="message"
                rows="5"
                placeholder="Tell us about your idea..."
                value={form.message}
                onChange={handleChange}
              />
              {errors.message && (
                <small className="form-error">{errors.message}</small>
              )}
            </div>

            <button type="submit" className="contact-submit-button">
              Send Message →
            </button>

            {submitted && (
              <div className="success-message">
                ✓ Thank you! Your message has been received.
              </div>
            )}
          </form>
        </div>
      </section>

      <section className="help-section">
        <p className="contact-label">HOW CAN WE HELP?</p>
        <h2>What Can We Help You With?</h2>
        <div className="help-options">
          {[
            ["Design Assistance", "Need help planning your perfect space?"],
            ["Room Ideas", "Looking for inspiration for your next room?"],
            ["Technical Support", "Having trouble using Nestora?"],
            ["Feedback", "Have an idea to improve Nestora?"]
          ].map(([title, text]) => (
            <div className="help-card" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="faq-section">
        <div className="faq-heading">
          <p className="contact-label">FAQ</p>
          <h2>Frequently Asked Questions</h2>
        </div>

        <div className="faq-list">
          {[
            ["Can I save my designs?", "Yes, you can save designs for later."],
            ["Can I design different rooms?", "Yes, explore different room categories."],
            ["Can I get AI suggestions?", "Explore AI-based colour and interior design suggestions."],
            ["Is Nestora beginner-friendly?", "Yes, Nestora makes interior design easy to explore."]
          ].map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="contact-final">
        <h2>Your Ideas Deserve <span>A Beautiful Space.</span></h2>
        <p>Start with an idea. We'll help you turn it into a space you'll love.</p>
      </section>
    </div>
  );
}

export default Contact;

