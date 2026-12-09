
import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import Navbar from "./Navbar";
import "./OrderHistory.css";

function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      const { data: authData, error: authError } =
        await supabase.auth.getUser();

      if (authError || !authData.user) {
        window.location.assign("/login");
        return;
      }

      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .eq("user_id", authData.user.id)
        .order("created_at", { ascending: false });

      if (error) {
        setErrorMessage("We couldn't load your orders. Please try again.");
        console.error("Order history error:", error);
      } else {
        setOrders(data || []);
      }

      setLoading(false);
    };

    fetchOrders();
  }, []);

  // Close popup when the Escape key is pressed
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setSelectedOrder(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-NG", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const formatPrice = (price) => {
    return `₦${Number(price).toLocaleString("en-NG")}`;
  };

  const getOrderReference = (id) => {
    return `SNK-${id.slice(0, 8).toUpperCase()}`;
  };

  const getStatusClass = (status) => {
    return (status || "Pending").toLowerCase().replace(/\s+/g, "-");
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="order-history-loading">
          <div className="order-history-spinner"></div>
          <p>Loading your orders...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="order-history-page">
        <div className="order-history-container">

          <div className="order-history-heading">
            <span>YOUR ACCOUNT</span>
            <h1>My Orders</h1>
            <p>
              Keep track of your orders and see what you've ordered from
              Snackk It.
            </p>
          </div>

          <div className="order-history-summary">
            <div>
              <span>Total Orders</span>
              <h2>{orders.length}</h2>
            </div>

            <div>
              <span>Latest Order</span>
              <h2>
                {orders.length > 0
                  ? formatDate(orders[0].created_at)
                  : "No orders yet"}
              </h2>
            </div>
          </div>

          {errorMessage ? (
            <div className="order-history-message">
              {errorMessage}
            </div>
          ) : orders.length === 0 ? (
            <div className="order-history-empty">
              <div className="order-empty-icon">🛍️</div>
              <h2>No Orders Yet</h2>
              <p>
                You haven't placed any orders yet. Your delicious snacks
                are waiting!
              </p>
              <a href="/shop">Explore Snacks</a>
            </div>
          ) : (
            <div className="order-history-list">
              {orders.map((order) => (
                <article className="order-history-card" key={order.id}>

                  <div className="order-card-header">
                    <div>
                      <span className="order-reference-label">
                        ORDER REFERENCE
                      </span>
                      <h3>{getOrderReference(order.id)}</h3>
                      <p>{formatDate(order.created_at)}</p>
                    </div>

                    <span
                      className={`order-status ${getStatusClass(
                        order.status
                      )}`}
                    >
                      {order.status || "Pending"}
                    </span>
                  </div>

                  <div className="order-card-divider"></div>

                  <div className="order-card-products">
                    {order.items.map((item, index) => (
                      <div
                        className="order-history-product"
                        key={`${order.id}-${index}`}
                      >
                        {item.image ? (
                          <img src={item.image} alt={item.name} />
                        ) : (
                          <div className="order-product-placeholder">
                            🍪
                          </div>
                        )}

                        <div className="order-product-info">
                          <h4>{item.name}</h4>
                          <p>Quantity: {item.quantity}</p>
                        </div>

                        <strong>
                          {formatPrice(item.price * item.quantity)}
                        </strong>
                      </div>
                    ))}
                  </div>

                  <div className="order-card-divider"></div>

                  <div className="order-card-footer">
                    <div>
                      <span>Order Total</span>
                      <h3>{formatPrice(order.total)}</h3>
                    </div>

                    <button
                      type="button"
                      className="view-order-btn"
                      onClick={() => setSelectedOrder(order)}
                    >
                      View Order Details
                    </button>
                  </div>

                </article>
              ))}
            </div>
          )}

        </div>
      </main>

      {/* ORDER DETAILS POPUP */}
      {selectedOrder && (
        <div
          className="order-modal-overlay"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="order-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="order-modal-header">
              <div>
                <span>ORDER DETAILS</span>
                <h2 id="order-modal-title">
                  {getOrderReference(selectedOrder.id)}
                </h2>
                <p>{formatDate(selectedOrder.created_at)}</p>
              </div>

              <button
                type="button"
                className="order-modal-close"
                onClick={() => setSelectedOrder(null)}
                aria-label="Close order details"
              >
                &times;
              </button>
            </div>

            <div className="order-modal-status">
              <span>Order Status</span>
              <strong
                className={`order-status ${getStatusClass(
                  selectedOrder.status
                )}`}
              >
                {selectedOrder.status || "Pending"}
              </strong>
            </div>

            <div className="order-modal-divider"></div>

            <section className="order-modal-section">
              <h3>Items Ordered</h3>

              <div className="order-modal-products">
                {selectedOrder.items.map((item, index) => (
                  <div
                    className="order-modal-product"
                    key={`${selectedOrder.id}-${index}`}
                  >
                    {item.image ? (
                      <img src={item.image} alt={item.name} />
                    ) : (
                      <div className="order-product-placeholder">
                        🍪
                      </div>
                    )}

                    <div className="order-modal-product-info">
                      <h4>{item.name}</h4>
                      <p>
                        {item.quantity} × {formatPrice(item.price)}
                      </p>
                    </div>

                    <strong>
                      {formatPrice(item.price * item.quantity)}
                    </strong>
                  </div>
                ))}
              </div>
            </section>

            <div className="order-modal-divider"></div>

            <section className="order-modal-section">
              <h3>Delivery Information</h3>

              <div className="order-delivery-detail">
                <span>Full Name</span>
                <p>{selectedOrder.full_name}</p>
              </div>

              <div className="order-delivery-detail">
                <span>Phone Number</span>
                <p>{selectedOrder.phone}</p>
              </div>

              <div className="order-delivery-detail">
                <span>Delivery Address</span>
                <p>{selectedOrder.delivery_address}</p>
              </div>

              {selectedOrder.note && (
                <div className="order-delivery-detail">
                  <span>Order Note</span>
                  <p>{selectedOrder.note}</p>
                </div>
              )}
            </section>

            <div className="order-modal-divider"></div>

            <div className="order-modal-total">
              <span>Order Total</span>
              <strong>{formatPrice(selectedOrder.total)}</strong>
            </div>

            <p className="order-modal-thankyou">
              Thank you for choosing Snackk It! ❤️
            </p>
          </div>
        </div>
      )}
    </>
  );
}

export default OrderHistory;