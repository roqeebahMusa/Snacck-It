import React, { useState, useEffect } from "react";
import "./Navbar.css";
import logo from "../assets/Snakk-it.png";
import { useCart } from "../contexts/CartContext";
import { supabase } from "../supabaseClient";

const Navbar = () => {
  const { cartItems } = useCart();

  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  const cartItemCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  useEffect(() => {
    const getUserSession = async () => {
      const { data, error } = await supabase.auth.getSession();

      if (!error) {
        setUser(data.session?.user || null);
      }

      setAuthLoading(false);
    };

    getUserSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
      setAuthLoading(false);
      setProfileOpen(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
    setProfileOpen(false);
  };

  const fullName =
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    "My Account";

  const email = user?.email || "";

  const getInitials = () => {
    if (fullName !== "My Account") {
      const nameParts = fullName.trim().split(/\s+/);

      if (nameParts.length >= 2) {
        return `${nameParts[0][0]}${nameParts[1][0]}`.toUpperCase();
      }

      return nameParts[0].slice(0, 2).toUpperCase();
    }

    return email.slice(0, 2).toUpperCase();
  };

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      alert(error.message);
      return;
    }

    closeMenu();
    window.location.assign("/");
  };

  return (
    <nav className="navbar">

      {/* Logo */}
      <a href="/" className="logo" onClick={closeMenu}>
        <img src={logo} alt="Snackk It Logo" />
      </a>

      {/* Mobile Hamburger Button */}
      <button
        className={`hamburger-btn ${menuOpen ? "open" : ""}`}
        type="button"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* Navigation Menu */}
      <div className={`navbar-menu ${menuOpen ? "menu-open" : ""}`}>

        {/* Navigation Links */}
        <div className="nav-links">
          <a
            href="/"
            className={window.location.pathname === "/" ? "active" : ""}
            onClick={closeMenu}
          >
            Home
          </a>

          <a
            href="/shop"
            className={window.location.pathname === "/shop" ? "active" : ""}
            onClick={closeMenu}
          >
            Shop
          </a>

          <a
            href="/about"
            className={window.location.pathname === "/about" ? "active" : ""}
            onClick={closeMenu}
          >
            About Us
          </a>

          <a
            href="/contact"
            className={window.location.pathname === "/contact" ? "active" : ""}
            onClick={closeMenu}
          >
            Contact
          </a>

          <a
            href="/services"
            className={window.location.pathname === "/services" ? "active" : ""}
            onClick={closeMenu}
          >
            Services
          </a>

          <a
            href="/faq"
            className={window.location.pathname === "/faq" ? "active" : ""}
            onClick={closeMenu}
          >
            FAQ
          </a>
        </div>

        {/* Navigation Actions */}
        <div className="nav-actions">

          {/* Search */}
          <button
            className="icon-btn"
            type="button"
            aria-label="Search"
          >
            <svg viewBox="0 0 24 24">
              <circle cx="10.8" cy="10.8" r="6.8" />
              <path d="m16 16 5 5" />
            </svg>
          </button>

          {/* Shopping Cart */}
          <a
            href="/cart"
            className="icon-btn cart-btn"
            aria-label="Shopping Cart"
            onClick={closeMenu}
          >
            <svg viewBox="0 0 24 24">
              <path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.5L22 8H6" />
              <circle cx="10" cy="20" r="1" />
              <circle cx="18" cy="20" r="1" />
            </svg>

            <span className="cart-count">{cartItemCount}</span>
          </a>

          {/* Login and Sign Up / User Profile */}
          {!authLoading && (
            <>
              {user ? (
                <div className="profile-container">

                  <button
                    type="button"
                    className="profile-btn"
                    aria-label="Open profile menu"
                    aria-expanded={profileOpen}
                    onClick={() => setProfileOpen(!profileOpen)}
                  >
                    {getInitials()}
                  </button>

                  {profileOpen && (
                    <div className="profile-dropdown">

                      <div className="profile-details">
                        <div className="profile-avatar">
                          {getInitials()}
                        </div>

                        <div className="profile-user-info">
                          <strong>{fullName}</strong>
                          <span>{email}</span>
                        </div>
                      </div>

                      <div className="profile-divider"></div>

                      {/* My Profile */}
                      <a
                        href="/profile"
                        className="profile-menu-link"
                        onClick={closeMenu}
                      >
                        <svg viewBox="0 0 24 24">
                          <circle cx="12" cy="8" r="4" />
                          <path d="M4 21a8 8 0 0 1 16 0" />
                        </svg>
                        My Profile
                      </a>

                      {/* My Orders */}
                      <a
                        href="/order-history"
                        className="profile-menu-link"
                        onClick={closeMenu}
                      >
                        <svg viewBox="0 0 24 24">
                          <path d="M4 4h16v16H4z" />
                          <path d="M8 8h8M8 12h8M8 16h5" />
                        </svg>
                        My Orders
                      </a>

                      <div className="profile-divider"></div>

                      {/* Logout */}
                      <button
                        type="button"
                        className="logout-btn"
                        onClick={handleLogout}
                      >
                        <svg viewBox="0 0 24 24">
                          <path d="M10 17l5-5-5-5" />
                          <path d="M15 12H3" />
                          <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
                        </svg>

                        Logout
                      </button>

                    </div>
                  )}

                </div>
              ) : (
                <>
                  <a
                    href="/login"
                    className="login-btn"
                    onClick={closeMenu}
                  >
                    Login
                  </a>

                  <a
                    href="/signup"
                    className="signup-btn"
                    onClick={closeMenu}
                  >
                    Sign Up
                  </a>
                </>
              )}
            </>
          )}

        </div>
      </div>
    </nav>
  );
};

export default Navbar;