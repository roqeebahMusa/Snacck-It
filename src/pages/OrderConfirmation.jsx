
import "./OrderConfirmation.css";

function OrderConfirmation() {
  const orderReference = sessionStorage.getItem("snackkItOrderReference");

  return (
    <div className="order-confirmation-page">
      <div className="confirmation-card">
        <div className="success-icon">✓</div>

        <p className="confirmation-label">ORDER RECEIVED</p>

        <h1>Thank You for Your Order!</h1>

        <p className="confirmation-message">
          Your order has been received successfully.
          We're excited to prepare your favourite snacks!
        </p>

        {orderReference && (
          <div className="confirmation-info">
            <h3>Your Order Reference</h3>
            <p>{orderReference}</p>
          </div>
        )}

        <div className="confirmation-info">
          <h3>What's Next?</h3>
          <p>
            We'll review your order and get it ready for delivery.
            Thank you for choosing Snackk It!
          </p>
        </div>

        <a href="/shop" className="confirmation-btn">
          Continue Shopping
        </a>

        <a href="/" className="back-home-link">
          Back to Home
        </a>
      </div>
    </div>
  );
}

export default OrderConfirmation;