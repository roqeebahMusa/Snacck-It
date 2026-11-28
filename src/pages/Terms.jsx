
import "./Terms.css";

function Terms() {
  return (
    <main className="terms-page">
      <a href="/" className="terms-logo">
        Snackk <span>It.</span>
      </a>

      <div className="terms-container">
        <div className="terms-heading">
          <p className="terms-label">SNACKK IT</p>
          <h1>Terms & Conditions</h1>
          <p>
            Please read these terms carefully before creating
            your Snackk It account.
          </p>
        </div>

        <section className="terms-section">
          <h2>1. Acceptance of Terms</h2>
          <p>
            By creating an account or using Snackk It, you agree
            to follow these Terms & Conditions. If you do not
            agree, please do not use our services.
          </p>
        </section>

        <section className="terms-section">
          <h2>2. Account Registration</h2>
          <p>
            You must provide accurate and complete information
            when creating your account. You are responsible for
            keeping your login details secure and for activities
            carried out through your account.
          </p>
        </section>

        <section className="terms-section">
          <h2>3. Orders and Products</h2>
          <p>
            All orders are subject to product availability.
            Product descriptions, images and prices are provided
            to help customers make informed purchasing decisions.
          </p>
        </section>

        <section className="terms-section">
          <h2>4. Pricing and Payments</h2>
          <p>
            Prices displayed on Snackk It are subject to change.
            Any applicable payment instructions or charges will
            be communicated during the ordering process.
          </p>
        </section>

        <section className="terms-section">
          <h2>5. Delivery</h2>
          <p>
            Delivery arrangements and estimated delivery times
            will be communicated to customers. Delivery times
            may vary depending on location and other circumstances.
          </p>
        </section>

        <section className="terms-section">
          <h2>6. Cancellations and Refunds</h2>
          <p>
            Any cancellation or refund request will be reviewed
            according to the applicable order conditions and
            Snackk It's refund policy.
          </p>
        </section>

        <section className="terms-section">
          <h2>7. Customer Responsibilities</h2>
          <p>
            Customers are expected to provide correct contact
            and delivery information and use the platform
            responsibly.
          </p>
        </section>

        <section className="terms-section">
          <h2>8. Privacy and Personal Information</h2>
          <p>
            Customer information will be handled in accordance
            with Snackk It's Privacy Policy. We encourage
            customers to review that policy before using
            the platform.
          </p>
        </section>

        <section className="terms-section">
          <h2>9. Changes to These Terms</h2>
          <p>
            Snackk It may update these Terms & Conditions when
            necessary. Updated terms will be published on
            this page.
          </p>
        </section>

        <section className="terms-section">
          <h2>10. Contact Us</h2>
          <p>
            If you have questions about these terms, please
            contact us through our Contact page.
          </p>
        </section>

        <a href="/signup" className="terms-back-btn">
          Back to Sign Up
        </a>
      </div>
    </main>
  );
}

export default Terms;
