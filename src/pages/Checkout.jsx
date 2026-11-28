
import { useCart } from "../contexts/CartContext";
import { useState } from "react";
import "./Checkout.css";

function Checkout() {
  const { cartItems } = useCart();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    note: "",
  });

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Your checkout form is ready. Order submission will be connected next!");
  };

  return (
    <div className="checkout-page">
      <section className="checkout-heading">
        <p>ALMOST THERE!</p>
        <h1>Checkout</h1>
        <span>Complete your delivery details to place your order.</span>
      </section>

      {cartItems.length === 0 ? (
        <div className="checkout-empty">
          <h2>Your cart is empty</h2>
          <p>Add some delicious snacks before proceeding to checkout.</p>
          <a href="/shop">Explore Snacks</a>
        </div>
      ) : (
        <div className="checkout-content">
          <form className="checkout-form" onSubmit={handleSubmit}>
            <h2>Delivery Information</h2>

            <div className="form-group">
              <label htmlFor="fullName">Full Name</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="address">Delivery Address</label>
              <textarea
                id="address"
                name="address"
                placeholder="Enter your complete delivery address"
                value={formData.address}
                onChange={handleChange}
                rows="4"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="note">
                Order Note <span>(Optional)</span>
              </label>
              <textarea
                id="note"
                name="note"
                placeholder="Any special instructions for your order?"
                value={formData.note}
                onChange={handleChange}
                rows="3"
              />
            </div>

            <button type="submit" className="place-order-btn">
              Place Order
            </button>
          </form>

          <div className="checkout-summary">
            <h2>Your Order</h2>

            <div className="checkout-products">
              {cartItems.map((item) => (
                <div className="checkout-product" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div>
                    <h3>{item.name}</h3>
                    <p>Quantity: {item.quantity}</p>
                  </div>

                  <strong>
                    ₦{(item.price * item.quantity).toLocaleString("en-NG")}
                  </strong>
                </div>
              ))}
            </div>

            <div className="checkout-total">
              <span>Subtotal</span>
              <strong>₦{subtotal.toLocaleString("en-NG")}</strong>
            </div>

            <div className="checkout-total">
              <span>Delivery</span>
              <span>Calculated separately</span>
            </div>

            <div className="checkout-grand-total">
              <span>Total</span>
              <strong>₦{subtotal.toLocaleString("en-NG")}</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Checkout;