
import Navbar from "./Navbar";
import "./Contact.css";

function Contact() {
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
                <p>hello@snackkit.com</p>
              </div>
            </div>

            <div className="contact-detail">
              <span>📞</span>
              <div>
                <h3>Phone</h3>
                <p>+234 000 000 0000</p>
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

            <form className="contact-form">
              <div className="contact-form-group">
                <label htmlFor="contactName">Full Name</label>
                <input
                  type="text"
                  id="contactName"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="contact-form-group">
                <label htmlFor="contactEmail">Email Address</label>
                <input
                  type="email"
                  id="contactEmail"
                  placeholder="Enter your email address"
                  required
                />
              </div>

              <div className="contact-form-group">
                <label htmlFor="contactSubject">Subject</label>
                <input
                  type="text"
                  id="contactSubject"
                  placeholder="What is your message about?"
                  required
                />
              </div>

              <div className="contact-form-group">
                <label htmlFor="contactMessage">Message</label>
                <textarea
                  id="contactMessage"
                  rows="5"
                  placeholder="Write your message here..."
                  required
                />
              </div>

              <button type="submit" className="contact-submit-btn">
                Send Message
              </button>
            </form>
          </div>
        </section>
      </main>
    </>
  );
}

export default Contact;