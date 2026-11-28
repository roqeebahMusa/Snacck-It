
import Navbar from "./Navbar";
import "./About.css";

function About() {
  return (
    <>
      <Navbar />

      <main className="about-page">

        {/* About Hero */}
        <section className="about-hero">
          <p className="about-label">GET TO KNOW US</p>

          <h1>
            A Little More About <span>Snackk It</span>
          </h1>

          <p className="about-hero-text">
            Bringing happiness to every bite, one delicious snack at a time.
          </p>
        </section>

        {/* Our Story */}
        <section className="about-story">
          <div className="about-story-content">
            <p className="about-label">OUR STORY</p>

            <h2>Good Snacks. Great Moments.</h2>

            <p>
              At Snackk It, we believe that good snacks make everyday moments
              even better. Whether you're relaxing at home, spending time
              with friends, working or simply craving something delicious,
              there's always room for a little snack happiness.
            </p>

            <p>
              We created Snackk It to make discovering and ordering your
              favourite treats simple, enjoyable and convenient.
            </p>
          </div>

          <div className="about-story-image">
            <img
              src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=900"
              alt="A selection of delicious snacks"
            />
          </div>
        </section>

        {/* Our Mission */}
        <section className="about-mission">
          <p className="about-label">WHAT WE BELIEVE IN</p>

          <h2>Our Mission</h2>

          <p>
            To make enjoying delicious snacks easier and more convenient
            by bringing people's favourite treats closer to them.
          </p>
        </section>

        {/* Why Choose Us */}
        <section className="about-why">
          <div className="about-section-heading">
            <p className="about-label">THE SNACKK IT EXPERIENCE</p>
            <h2>Why Choose Us?</h2>
            <p>
              We're here to make your snacking experience simple and enjoyable.
            </p>
          </div>

          <div className="about-benefits">
            <div className="about-benefit-card">
              <div className="benefit-icon">🍪</div>
              <h3>Delicious Choices</h3>
              <p>
                Discover a variety of tasty treats for your cravings.
              </p>
            </div>

            <div className="about-benefit-card">
              <div className="benefit-icon">🛍️</div>
              <h3>Easy Ordering</h3>
              <p>
                Browse, select and order your favourite snacks with ease.
              </p>
            </div>

            <div className="about-benefit-card">
              <div className="benefit-icon">🧡</div>
              <h3>Made With Care</h3>
              <p>
                We want every experience with Snackk It to feel special.
              </p>
            </div>
          </div>
        </section>

        {/* Closing Section */}
        <section className="about-closing">
          <h2>Life Is Better With Snacks!</h2>

          <p>
            Whatever the moment, there's always something delicious waiting
            for you.
          </p>

          <a href="/shop">Explore Our Snacks</a>
        </section>

      </main>
    </>
  );
}

export default About;