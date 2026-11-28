
import { useState } from "react";
import { supabase } from "../supabaseClient";
import "./Login.css";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: formData.email.trim(),
        password: formData.password,
      });

      if (error) {
        alert(error.message);
        return;
      }

      alert("Login successful. Welcome to Snackk It!");

      window.location.href = "/shop";
    } catch (error) {
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <a href="/" className="login-logo">
        Snackk <span>It.</span>
      </a>

      <div className="login-container">
        <div className="login-heading">
          <p className="login-label">WELCOME BACK</p>
          <h1>Log In to Your Account</h1>
          <p>We're happy to have you back!</p>
        </div>

        <form
          className="login-form"
          onSubmit={handleSubmit}
          autoComplete="on"
        >
          <div className="login-form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email address"
              value={formData.email}
              onChange={handleChange}
              autoComplete="username"
              required
            />
          </div>

          <div className="login-form-group">
            <label htmlFor="password">Password</label>

            <div className="login-password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="login-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
          </div>

          <div className="login-forgot-password">
            <a href="/forgot-password">Forgot Password?</a>
          </div>

          <button
            type="submit"
            className="login-submit-btn"
            disabled={loading}
          >
            {loading ? "Logging In..." : "Log In"}
          </button>
        </form>

        <p className="login-signup-link">
          Don't have an account? <a href="/signup">Sign Up</a>
        </p>

        <a href="/" className="login-back-link">
          ← Back to Home
        </a>
      </div>
    </main>
  );
}

export default Login;
