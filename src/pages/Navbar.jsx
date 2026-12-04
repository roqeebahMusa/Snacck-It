// import React from 'react'
// import "./Navbar.css"
// import logo from "../assets/Snakk-it.png";
// import newLogo from "../assets/Snackk-It2.png";
// import { useCart } from "../contexts/CartContext";

// const Navbar = () => {

//   const { cartItems } = useCart();

//   const cartItemCount = cartItems.reduce(
//   (total, item) => total + item.quantity,
//   0
// );

//   return (
//     <>
//       {/* Navigation Bar */}
//       <nav className="navbar">

//         {/* Logo */}
//         <a href="/" className="logo">
//           <img src={logo} alt="Snackk It Logo" />
//         </a>

//         {/* Navigation Links */}
//       <div className="nav-links">
//        <a href="/" className={window.location.pathname === "/" ? "active" : ""}>Home</a>

//       <a href="/shop" className={window.location.pathname === "/shop" ? "active" : ""}>Shop</a>

//         <a href="/about" className={window.location.pathname === "/about" ? "active" : ""}>About Us</a>
//         <a href="/contact" className={window.location.pathname === "/contact" ? "active" : ""}>Contact</a>
//         <a href="/services" className={window.location.pathname === "/services" ? "active" : ""}>Services</a>
//         <a href="/faq" className={window.location.pathname === "/faq" ? "active" : ""}>FAQ</a>
//       </div>

//         {/* Navigation Actions */}
//         <div className="nav-actions">

//           {/* Search */}
//           <button className="icon-btn" type="button" aria-label="Search">
//             <svg viewBox="0 0 24 24">
//               <circle cx="10.8" cy="10.8" r="6.8" />
//               <path d="m16 16 5 5" />
//             </svg>
//           </button>

//           {/* Shopping Cart */}
//           <a href="/cart" className="icon-btn cart-btn" aria-label="Shopping Cart">
//             <svg viewBox="0 0 24 24">
//               <path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.5L22 8H6" />
//               <circle cx="10" cy="20" r="1" />
//               <circle cx="18" cy="20" r="1" />
//             </svg>
//             <span className="cart-count">{cartItemCount}</span>
//           </a>

//           {/* Login and Sign Up */}
//           <a href="/login" className="login-btn">Login</a>
//           <a href="/signup" className="signup-btn">Sign Up</a>

//         </div>

//       </nav>
//     </>
//   )
// }

// export default Navbar



import React, { useState } from "react";
import "./Navbar.css";
import logo from "../assets/Snakk-it.png";
import { useCart } from "../contexts/CartContext";

const Navbar = () => {
  const { cartItems } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const cartItemCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const closeMenu = () => {
    setMenuOpen(false);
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
          <a href="/" className={window.location.pathname === "/" ? "active" : ""} onClick={closeMenu}>Home</a>

          <a href="/shop" className={window.location.pathname === "/shop" ? "active" : ""} onClick={closeMenu}>Shop</a>

          <a href="/about" className={window.location.pathname === "/about" ? "active" : ""} onClick={closeMenu}>About Us</a>

          <a href="/contact" className={window.location.pathname === "/contact" ? "active" : ""} onClick={closeMenu}>Contact</a>

          <a href="/services" className={window.location.pathname === "/services" ? "active" : ""} onClick={closeMenu}>Services</a>

          <a href="/faq" className={window.location.pathname === "/faq" ? "active" : ""} onClick={closeMenu}>FAQ</a>
        </div>

        {/* Navigation Actions */}
        <div className="nav-actions">

          {/* Search */}
          <button className="icon-btn" type="button" aria-label="Search">
            <svg viewBox="0 0 24 24">
              <circle cx="10.8" cy="10.8" r="6.8" />
              <path d="m16 16 5 5" />
            </svg>
          </button>

          {/* Shopping Cart */}
          <a href="/cart" className="icon-btn cart-btn" aria-label="Shopping Cart" onClick={closeMenu}>
            <svg viewBox="0 0 24 24">
              <path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.5L22 8H6" />
              <circle cx="10" cy="20" r="1" />
              <circle cx="18" cy="20" r="1" />
            </svg>
            <span className="cart-count">{cartItemCount}</span>
          </a>

          {/* Login and Sign Up */}
          <a href="/login" className="login-btn" onClick={closeMenu}>Login</a>
          <a href="/signup" className="signup-btn" onClick={closeMenu}>Sign Up</a>

        </div>
      </div>

    </nav>
  );
};

export default Navbar;