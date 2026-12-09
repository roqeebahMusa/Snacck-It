
import { useState } from "react";
import Navbar from "./Navbar";
import { supabase } from "../supabaseClient";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setSuccessMessage("");
    setErrorMessage("");

    try {
      const { error } = await supabase
        .from("contact_messages")
        .insert([
          {
            full_name: formData.full_name.trim(),
            email: formData.email.trim(),
            subject: formData.subject.trim(),
            message: formData.message.trim(),
          },
        ]);

      if (error) {
        throw error;
      }

      setSuccessMessage(
        "Your message has been sent successfully! We'll get back to you soon."
      );

      setFormData({
        full_name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("Contact form error:", error);

      setErrorMessage(
        "Sorry, we couldn't send your message. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="contact-page">
        <section className="contact-hero">
          <p className="contact-label">WE'D LOVE TO HEAR FROM YOU</p>
          <h1>Let's Talk <span>Snacks!</span></h1>
          <p>
            Have a question, need help with an order, or simply want to say hello?
            We're always happy to hear from you.
          </p>
        </section>

        <section className="contact-content">
          <div className="contact-info">
            <p className="contact-label">GET IN TOUCH</p>
            <h2>We're Here to Help</h2>
            <p>
              Reach out to us through any of the channels below.
              We'll be happy to assist you.
            </p>

            <div className="contact-detail">
              <span>✉️</span>
              <div>
                <h3>Email</h3>
                <p>roqebahmusa19@gmail.com</p>
              </div>
            </div>

            <div className="contact-detail">
              <span>📞</span>
              <div>
                <h3>Phone</h3>
                <p>+234 907 359 7639</p>
              </div>
            </div>

            <div className="contact-detail">
              <span>📍</span>
              <div>
                <h3>Location</h3>
                <p>Nigeria</p>
              </div>
            </div>
          </div>

          <div className="contact-form-container">
            <h2>Send Us a Message</h2>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-group">
                <label htmlFor="contactName">Full Name</label>
                <input
                  type="text"
                  id="contactName"
                  name="full_name"
                  placeholder="Enter your full name"
                  value={formData.full_name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-form-group">
                <label htmlFor="contactEmail">Email Address</label>
                <input
                  type="email"
                  id="contactEmail"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-form-group">
                <label htmlFor="contactSubject">Subject</label>
                <input
                  type="text"
                  id="contactSubject"
                  name="subject"
                  placeholder="What is your message about?"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-form-group">
                <label htmlFor="contactMessage">Message</label>
                <textarea
                  id="contactMessage"
                  name="message"
                  rows="5"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              {successMessage && (
                <p className="contact-success-message" role="status">
                  {successMessage}
                </p>
              )}

              {errorMessage && (
                <p className="contact-error-message" role="alert">
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                className="contact-submit-btn"
                disabled={loading}
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </section>
      </main>
    </>
  );
}

export default Contact;