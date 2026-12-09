
import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import Navbar from "./Navbar";
import "./Profile.css";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  useEffect(() => {
    const getProfile = async () => {
      const { data, error } = await supabase.auth.getUser();

      if (error || !data.user) {
        window.location.assign("/login");
        return;
      }

      const currentUser = data.user;

      setUser(currentUser);
      setFullName(currentUser.user_metadata?.full_name || "");
      setPhone(currentUser.user_metadata?.phone || "");
      setLoading(false);
    };

    getProfile();
  }, []);

  const getInitials = () => {
    if (!fullName.trim()) {
      return user?.email?.slice(0, 2).toUpperCase() || "U";
    }

    return fullName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase();
  };

  const handleSave = async (e) => {
    e.preventDefault();

    setSaving(true);
    setMessage("");

    const { data, error } = await supabase.auth.updateUser({
      data: {
        full_name: fullName.trim(),
        phone: phone.trim(),
      },
    });

    setSaving(false);

    if (error) {
      setMessage(error.message);
      setMessageType("error");
      return;
    }

    setUser(data.user);
    setMessage("Your profile has been updated successfully!");
    setMessageType("success");
  };

  if (loading) {
    return (
      <div className="profile-loading">
        <div className="profile-loader"></div>
        <p>Loading your profile...</p>
      </div>
    );
  }

  return (
    <>
      <Navbar />

      <main className="profile-page">
        <div className="profile-content">

          {/* Page Heading */}
          <div className="profile-heading">
            <div>
              <span className="profile-eyebrow">YOUR ACCOUNT</span>
              <h1>My Profile</h1>
              <p>
                Manage your personal information and keep your account details
                up to date.
              </p>
            </div>
          </div>

          {/* Profile Overview */}
          <section className="profile-overview">
            <div className="profile-overview-left">
              <div className="profile-large-avatar">
                {getInitials()}
              </div>

              <div className="profile-overview-info">
                <span className="profile-welcome">Welcome back!</span>
                <h2>{fullName || "My Account"}</h2>
                <p>{user?.email}</p>
              </div>
            </div>

            <div className="profile-overview-tag">
              <span className="profile-status-dot"></span>
              Account
            </div>
          </section>

          {/* Personal Information */}
          <section className="profile-card">
            <div className="profile-section-heading">
              <div className="profile-section-icon">
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21a8 8 0 0 1 16 0" />
                </svg>
              </div>

              <div>
                <h2>Personal Information</h2>
                <p>Update your personal details below.</p>
              </div>
            </div>

            <div className="profile-card-divider"></div>

            <form onSubmit={handleSave} className="profile-form">

              <div className="profile-form-grid">

                <div className="profile-field">
                  <label htmlFor="profile-name">Full Name</label>
                  <input
                    id="profile-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="profile-field">
                  <label htmlFor="profile-email">Email Address</label>
                  <input
                    id="profile-email"
                    type="email"
                    value={user?.email || ""}
                    readOnly
                  />
                  <small>Email address cannot be changed here.</small>
                </div>

                <div className="profile-field">
                  <label htmlFor="profile-phone">Phone Number</label>
                  <input
                    id="profile-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter your phone number"
                  />
                </div>

              </div>

              {message && (
                <div className={`profile-message ${messageType}`}>
                  {message}
                </div>
              )}

              <div className="profile-form-footer">
                <p>Your information is saved securely to your account.</p>

                <button
                  type="submit"
                  className="profile-save-btn"
                  disabled={saving}
                >
                  {saving ? (
                    <>
                      <span className="profile-button-spinner"></span>
                      Saving...
                    </>
                  ) : (
                    "Save Changes"
                  )}
                </button>
              </div>

            </form>
          </section>

        </div>
      </main>
    </>
  );
};

export default Profile;