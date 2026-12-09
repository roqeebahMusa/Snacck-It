
import { useCart } from "../contexts/CartContext";
import { useState } from "react";
import { supabase } from "../supabaseClient";
import "./Checkout.css";

function Checkout() {
  const { cartItems, clearCart } = useCart();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    note: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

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

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      setErrorMessage("Your cart is empty.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      // Get the currently logged-in customer
      const { data, error: authError } = await supabase.auth.getUser();

      if (authError) {
        throw authError;
      }

      const user = data?.user;

      if (!user) {
        setErrorMessage("Please log in before placing your order.");
        setIsSubmitting(false);
        return;
      }

      // Save the order in Supabase
      const { data: order, error: orderError } = await supabase
        .from("orders")
        .insert([
          {
            user_id: user.id,
            full_name: formData.fullName.trim(),
            phone: formData.phone.trim(),
            delivery_address: formData.address.trim(),
            note: formData.note.trim(),
            items: cartItems.map((item) => ({
              product_id: item.id,
              name: item.name,
              price: item.price,
              quantity: item.quantity,
              image: item.image,
            })),
            subtotal: subtotal,
            total: subtotal,
          },
        ])
        .select("id")
        .single();

      if (orderError) {
        throw orderError;
      }

      // Create a customer-friendly order reference
      const orderReference = `SNK-${order.id
        .slice(0, 8)
        .toUpperCase()}`;

      sessionStorage.setItem(
        "snackkItOrderReference",
        orderReference
      );

      // Clear the cart only after successful order submission
      clearCart();

      // Redirect to order confirmation
      window.location.assign("/order-confirmation");
    } catch (error) {
      console.error("Order submission error:", error);

      setErrorMessage(
        error.message || "Something went wrong. Please try again."
      );

      setIsSubmitting(false);
    }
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

            {errorMessage && (
              <p className="checkout-error">{errorMessage}</p>
            )}

            <button
              type="submit"
              className="place-order-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Placing Order..." : "Place Order"}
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