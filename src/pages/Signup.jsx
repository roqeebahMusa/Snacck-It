import { useState } from "react";
import { supabase } from "../supabaseClient";
import logo from "../assets/Snackk-It2.png";
import "./Signup.css";

function Signup() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [resendMessage, setResendMessage] = useState("");
  const [resendCooldown, setResendCooldown] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));

    setErrorMessage("");
  };

  const requirements = [
    {
      label: "At least 8 characters",
      valid: formData.password.length >= 8,
    },
    {
      label: "One uppercase letter (A-Z)",
      valid: /[A-Z]/.test(formData.password),
    },
    {
      label: "One lowercase letter (a-z)",
      valid: /[a-z]/.test(formData.password),
    },
    {
      label: "One number (0-9)",
      valid: /[0-9]/.test(formData.password),
    },
    {
      label: "One special character (#, $, %, @, !)",
      valid: /[^A-Za-z0-9]/.test(formData.password),
    },
  ];

  const allRequirementsMet = requirements.every(
    (requirement) => requirement.valid
  );

  const passwordStrength = requirements.filter(
    (requirement) => requirement.valid
  ).length;

  const strengthLabel =
    passwordStrength <= 2
      ? "Weak"
      : passwordStrength <= 4
      ? "Medium"
      : "Strong";

  const passwordsMatch =
    formData.confirmPassword.length > 0 &&
    formData.password === formData.confirmPassword;

  const passwordsDoNotMatch =
    formData.confirmPassword.length > 0 && !passwordsMatch;

  const formIsValid =
    formData.fullName.trim() !== "" &&
    formData.email.trim() !== "" &&
    allRequirementsMet &&
    passwordsMatch &&
    acceptedTerms;

  const handleResendEmail = async () => {
    if (resendLoading || resendCooldown) return;

    setResendLoading(true);
    setResendMessage("");

    try {
      const { error } = await supabase.auth.resend({
        type: "signup",
        email: formData.email.trim(),
        options: {
          emailRedirectTo: `${window.location.origin}/login`,
        },
      });

      if (error) {
        setResendMessage(error.message);
        return;
      }

      setResendMessage("Confirmation email sent successfully!");
      setResendCooldown(true);

      setTimeout(() => {
        setResendCooldown(false);
      }, 60000);
    } catch (error) {
      console.error("Resend email error:", error);
      setResendMessage("Unable to resend email. Please try again.");
    } finally {
      setResendLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formIsValid || loading) return;

    setLoading(true);
    setErrorMessage("");

    try {
      const { data, error } = await supabase.auth.signUp({
        email: formData.email.trim(),
        password: formData.password,
        options: {
          data: {
            full_name: formData.fullName.trim(),
          },
          emailRedirectTo: `${window.location.origin}/login`,
        },
      });

      if (error) {
        setErrorMessage(error.message);
        return;
      }

      if (data.user) {
        setShowSuccessModal(true);
      }
    } catch (error) {
      console.error("Signup error:", error);
      setErrorMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="signup-page">
      <div className="signup-layout">

        {/* LEFT BRANDING SECTION */}
        <section className="signup-brand-panel">
         <a href="/" className="logo">
                 <img src={logo} alt="Snackk It Logo" />
               </a>

          <div className="signup-brand-content">
            <p className="signup-brand-label">WELCOME TO SNACKK IT</p>

            <h1>
              Good Snacks.
              <br />
              Great Moments.
            </h1>

            <p className="signup-brand-description">
              Your happiness, one bite away! Discover delicious snacks
              and make every moment a little more special.
            </p>

            <div className="signup-brand-image">
              <img
                src="https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1000&q=85"
                alt="A delicious selection of freshly prepared snacks"
              />
            </div>

            <p className="signup-brand-footer">
              A little happiness in every bite.
            </p>
          </div>
        </section>

        {/* RIGHT SIGNUP SECTION */}
        <section className="signup-form-panel">
          <div className="signup-form-container">

            <div className="signup-heading">
              <p className="signup-label">JOIN THE SNACKK IT FAMILY</p>
              <h2>Create Your Account</h2>
              <p>Sign up and make every snack moment special.</p>
            </div>

            <form className="signup-form" onSubmit={handleSubmit}>

              {/* FULL NAME */}
              <div className="signup-form-group">
                <label htmlFor="fullName">Full Name</label>

                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                />
              </div>

              {/* EMAIL */}
              <div className="signup-form-group">
                <label htmlFor="email">Email Address</label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>

              {/* PASSWORD */}
              <div className="signup-form-group">
                <label htmlFor="password">Password</label>

                <div className="signup-password-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    className="signup-password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 3l18 18" />
                        <path d="M10.6 10.6a2 2 0 002.8 2.8" />
                        <path d="M9.9 5.2A10.8 10.8 0 0112 5c5 0 8.5 4.5 9.5 7-.4 1-1.2 2.2-2.4 3.3" />
                        <path d="M6.2 6.2C4.3 7.5 3 9.5 2.5 12c.5 1.3 2.5 4.5 6.5 6.2A10 10 0 0012 19c1 0 2-.2 2.8-.5" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>

                {formData.password.length > 0 && (
                  <div className="password-feedback">
                    <div className="password-requirements">
                      <p>Your password must contain:</p>

                      {requirements.map((requirement, index) => (
                        <div
                          key={index}
                          className={`password-requirement ${
                            requirement.valid ? "valid" : ""
                          }`}
                        >
                          <span>{requirement.valid ? "✓" : "○"}</span>
                          {requirement.label}
                        </div>
                      ))}
                    </div>

                    <div className="password-strength">
                      <div className="password-strength-heading">
                        <span>Password strength</span>
                        <span className={`strength-label ${strengthLabel.toLowerCase()}`}>
                          {strengthLabel}
                        </span>
                      </div>

                      <div className="strength-bar">
                        <div
                          className={`strength-fill ${strengthLabel.toLowerCase()}`}
                          style={{
                            width: `${(passwordStrength / 5) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* CONFIRM PASSWORD */}
              <div className="signup-form-group">
                <label htmlFor="confirmPassword">Confirm Password</label>

                <div className="signup-password-wrapper">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    id="confirmPassword"
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    className="signup-password-toggle"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                  >
                    {showConfirmPassword ? (
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 3l18 18" />
                        <path d="M10.6 10.6a2 2 0 002.8 2.8" />
                        <path d="M9.9 5.2A10.8 10.8 0 0112 5c5 0 8.5 4.5 9.5 7-.4 1-1.2 2.2-2.4 3.3" />
                        <path d="M6.2 6.2C4.3 7.5 3 9.5 2.5 12c.5 1.3 2.5 4.5 6.5 6.2A10 10 0 0012 19c1 0 2-.2 2.8-.5" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>

                {formData.confirmPassword.length > 0 && (
                  <p
                    className={`password-match-message ${
                      passwordsMatch ? "match" : "no-match"
                    }`}
                  >
                    {passwordsMatch
                      ? "✓ Passwords match!"
                      : "✕ Passwords do not match"}
                  </p>
                )}
              </div>

              {/* TERMS */}
              <div className="signup-terms">
                <label>
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                  />

                  <span>
                    I agree to the{" "}
                    <a href="/terms" target="_blank" rel="noopener noreferrer">
                      Terms & Conditions
                    </a>
                  </span>
                </label>
              </div>

              {errorMessage && (
                <p className="signup-error-message" role="alert">
                  {errorMessage}
                </p>
              )}

              {/* SUBMIT */}
              <button
                type="submit"
                className="signup-submit-btn"
                disabled={!formIsValid || loading}
              >
                {loading ? (
                  <span className="signup-loading">
                    <span className="signup-spinner" />
                    Creating Account...
                  </span>
                ) : (
                  "Create Account"
                )}
              </button>
            </form>

            <p className="signup-login-link">
              Already have an account? <a href="/login">Log In</a>
            </p>

            <a href="/" className="signup-back-link">
              ← Back to Home
            </a>
          </div>
        </section>
      </div>

      {/* EMAIL CONFIRMATION POPUP */}
      {showSuccessModal && (
        <div className="signup-modal-overlay">
          <div
            className="signup-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="signup-modal-title"
          >
            <div className="signup-modal-icon">📩</div>

            <h2 id="signup-modal-title">Check Your Email!</h2>

            <p>
              Your Snackk It account has been created successfully!
              We've sent a confirmation link to:
            </p>

            <p>
              <strong>{formData.email}</strong>
            </p>

            <p>
              Please check your inbox and click the confirmation link
              to activate your account. Once confirmed, you'll be
              redirected to the Login page.
            </p>

            <div className="signup-resend-section">
              <p>Didn't receive the email?</p>

              <button
                type="button"
                className="signup-resend-btn"
                onClick={handleResendEmail}
                disabled={resendLoading || resendCooldown}
              >
                {resendLoading
                  ? "Sending..."
                  : resendCooldown
                  ? "Please wait 60 seconds..."
                  : "Resend Confirmation Email"}
              </button>

              {resendMessage && (
                <p className="signup-resend-message">
                  {resendMessage}
                </p>
              )}
            </div>

            <button
              type="button"
              className="signup-modal-btn"
              onClick={() => setShowSuccessModal(false)}
            >
              Okay, I'll Check My Email
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

export default Signup;