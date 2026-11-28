
import Navbar from "./Navbar";
import "./Services.css";

function Services() {
  return (
    <>
      <Navbar />

      <main className="services-page">
        <section className="services-hero">
          <p className="services-label">WHAT WE OFFER</p>
          <h1>Making Every Snack Moment <span>Special</span></h1>
          <p>
            From discovering your favourite treats to getting them delivered,
            Snackk It makes enjoying snacks simple and convenient.
          </p>
          <a href="/shop">Explore Our Snacks</a>
        </section>

        <section className="services-content">
          <div className="services-heading">
            <p className="services-label">THE SNACKK IT EXPERIENCE</p>
            <h2>Our Services</h2>
            <p>Everything you need for a delightful snacking experience.</p>
          </div>

          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🍪</div>
              <h3>Snack Shopping</h3>
              <p>
                Explore a variety of delicious snacks and discover
                something perfect for your cravings.
              </p>
            </div>

            <div className="service-card">
              <div className="service-icon">🛒</div>
              <h3>Easy Online Ordering</h3>
              <p>
                Browse products, select your preferred quantities
                and place your order conveniently online.
              </p>
            </div>

            <div className="service-card">
              <div className="service-icon">🚚</div>
              <h3>Delivery Arrangements</h3>
              <p>
                Provide your delivery details at checkout so
                your order can be arranged for delivery.
              </p>
            </div>

            <div className="service-card">
              <div className="service-icon">📦</div>
              <h3>Order Management</h3>
              <p>
                Review your snack selection, update quantities
                and check your order summary before checkout.
              </p>
            </div>

            <div className="service-card">
              <div className="service-icon">💬</div>
              <h3>Customer Support</h3>
              <p>
                Have a question or need assistance?
                Reach out to us through our Contact page.
              </p>
            </div>

            <div className="service-card">
              <div className="service-icon">🧡</div>
              <h3>A Better Snacking Experience</h3>
              <p>
                Enjoy a simple and welcoming shopping experience
                designed around your love for snacks.
              </p>
            </div>
          </div>
        </section>

        <section className="services-closing">
          <h2>Your Next Favourite Snack Is Waiting!</h2>
          <p>
            Discover delicious treats and make your next snack moment special.
          </p>
          <a href="/shop">Start Shopping</a>
        </section>
      </main>
    </>
  );
}

export default Services;