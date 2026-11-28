
import "./Home.css";
import logo from "../assets/Snakk-it.png";
import newLogo from "../assets/Snackk-It2.png";
import Navbar from "./Navbar";

function Home() {
  return (
    <>
    <main className="home-page">

<Navbar />
      

{/* Hero Section */}
<section className="hero-section">

  {/* Hero Text Content */}
  <div className="hero-content">

    <p className="hero-tag">
      YOUR HAPPINESS, ONE BITE AWAY!
    </p>

    <h1>
      Good Snacks.
      <br />
      Great <span>Moments.</span>
    </h1>

    <p className="hero-description">
      Your favourite snacks, all in one place.
      Find something delicious, place your order
      and let the snacking begin!
    </p>

    <a href="/shop" className="shop-btn">
      Explore Snacks
      <span>→</span>
    </a>
  </div>

  {/* Hero Image */}

  <div className="hero-image">
    <img
      src="https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=1000&auto=format&fit=crop&q=85"
  alt="A delicious assortment of snacks"/>
  </div>
</section>


{/* Featured Snacks Section */}
<section className="featured-section">
  <div className="section-heading">
    <p className="section-tag">A LITTLE SOMETHING DELICIOUS</p>
    <h2>Our Featured Snacks</h2>
    <p>
      Discover something delicious from our collection
      of tasty treats.
    </p>
  </div>

  <div className="snack-grid">
    <div className="snack-card">
      <div className="snack-image">
        <img
          src="https://egunsifoods.com/cdn/shop/articles/Chin_Chin_2100x.jpg?v=1639595235"
          alt="Chin Chin"
        />
      </div>
      <h3>Chin Chin</h3>
      <p>Crunchy, golden and delicious.</p>
    </div>

    <div className="snack-card">
      <div className="snack-image">
        <img
          src="https://images.deliveryhero.io/image/talabat/MenuItems/Glazed_Ring639147802296768112.png"
          alt="Doughnuts"
        />
      </div>
      <h3>Doughnuts</h3>
      <p>Soft, sweet and satisfying.</p>
    </div>

    <div className="snack-card">
      <div className="snack-image">
        <img
          src="https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/food_pics_v2/medium/nigerian_meat_pie.jpg"
          alt="Meat Pie"
        />
      </div>
      <h3>Meat Pie</h3>
      <p>A tasty treat for any moment.</p>
    </div>

    <div className="snack-card">
      <div className="snack-image">
        <img
          src="https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600"
          alt="Cookies"
        />
      </div>
      <h3>Cookies</h3>
      <p>Sweet bites worth enjoying.</p>
    </div>
  </div>
</section>


{/* Why Choose Snackk It Section */}
<section className="why-choose-section">
  <div className="section-heading">
    <p className="section-tag">THE SNACKK IT EXPERIENCE</p>
    <h2>Why Choose Snackk It?</h2>
    <p>
      Great snacks, easy ordering and a delightful
      experience every time.
    </p>
  </div>

  <div className="benefits-grid">
    <div className="benefit-card">
      <div className="benefit-icon">🍪</div>
      <h3>Quality Snacks</h3>
      <p>
        Enjoy delicious treats selected to make
        every snacking moment special.
      </p>
    </div>

    <div className="benefit-card">
      <div className="benefit-icon">🛍️</div>
      <h3>Easy Ordering</h3>
      <p>
        Find your favourite snacks and place
        your order with just a few clicks.
      </p>
    </div>

    <div className="benefit-card">
      <div className="benefit-icon">🚚</div>
      <h3>Convenient Delivery</h3>
      <p>
        Have your favourite snacks delivered
        straight to your preferred address.
      </p>
    </div>
  </div>
</section>


{/* Special Offers Section */}
<section className="special-offer-section">
  <div className="offer-content">
    <p className="offer-tag">A LITTLE SOMETHING SPECIAL</p>

    <h2>
      Your Next Favourite Snack
      <span> Is Waiting!</span>
    </h2>

    <p className="offer-description">
      Discover delicious treats, explore our collection
      and make every moment a little more enjoyable.
    </p>

    <a href="/shop" className="offer-btn">
      Explore Our Snacks <span>→</span>
    </a>
  </div>
</section>

    </main>


{/* Footer Section */}
<footer className="footer-section">
  <div className="footer-container">

    {/* Brand Information */}
    <div className="footer-brand">
      <a href="/" className="footer-logo">
        <img src={newLogo} alt="Snackk It Logo" />
      </a>

      <p>
        Good snacks, great moments. Discover delicious
        treats and enjoy every bite with Snackk It.
      </p>
    </div>

    {/* Quick Links */}
    <div className="footer-links">
      <h3>Quick Links</h3>
      <a href="/">Home</a>
      <a href="/shop">Shop</a>
      <a href="/about">About Us</a>
      <a href="/contact">Contact</a>
    </div>

    {/* Shopping Links */}
    <div className="footer-links">
      <h3>Explore</h3>
      <a href="/shop">All Snacks</a>
      <a href="/shop">Featured Snacks</a>
      <a href="/shop">Special Offers</a>
    </div>

    {/* Contact Information */}
    <div className="footer-contact">
      <h3>Get In Touch</h3>
      <p>Have a question or need assistance?</p>
      <a href="/contact" className="footer-contact-link">
        Contact Us →
      </a>
    </div>

  </div>

  {/* Copyright */}

  <div className="footer-bottom">
    <p>© 2026 Snackk It. All rights reserved.</p>
    <p>Made with LOVE for snack lovers.</p>
  </div>
</footer>
</>
  );
}

export default Home;