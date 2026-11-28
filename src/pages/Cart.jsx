
import { useCart } from "../contexts/CartContext";
import "./Cart.css";

function Cart() {
  const { cartItems, setItemQuantity } = useCart();

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">
      <section className="cart-heading">
        <p>YOUR SNACK SELECTION</p>
        <h1>My Shopping Cart</h1>
        <span>Review your favourite treats before checkout.</span>
      </section>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <p>You haven't added any snacks yet.</p>
          <a href="/shop">Explore Snacks</a>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-items">
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-item-details">
                  <h3>{item.name}</h3>

                  <p>
                    ₦{item.price.toLocaleString("en-NG")}
                  </p>

                  <div className="cart-quantity-selector">
                    <button
                      type="button"
                      onClick={() =>
                        setItemQuantity(item, item.quantity - 1)
                      }
                      aria-label={`Decrease ${item.name} quantity`}
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      type="button"
                      onClick={() =>
                        setItemQuantity(item, item.quantity + 1)
                      }
                      aria-label={`Increase ${item.name} quantity`}
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    className="remove-item-btn"
                    onClick={() => setItemQuantity(item, 0)}
                  >
                    Remove
                  </button>
                </div>

                <strong>
                  ₦{(item.price * item.quantity).toLocaleString("en-NG")}
                </strong>
              </div>
            ))}

            <a href="/shop" className="continue-shopping">
              ← Continue Shopping
            </a>
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Subtotal</span>
              <strong>₦{subtotal.toLocaleString("en-NG")}</strong>
            </div>

            <div className="summary-row">
              <span>Delivery</span>
              <span>Calculated at checkout</span>
            </div>

            <div className="summary-row total-row">
              <span>Total</span>
              <strong>₦{subtotal.toLocaleString("en-NG")}</strong>
            </div>

            <a href="/checkout" className="proceed-checkout-btn">
                Proceed to Checkout
            </a>

          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;