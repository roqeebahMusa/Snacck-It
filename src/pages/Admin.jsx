
import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import Navbar from "./Navbar";
import "./Admin.css";

const ORDER_STATUSES = [
  "Pending",
  "Processing",
  "Out for Delivery",
  "Completed",
];

const Admin = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [updatingOrderId, setUpdatingOrderId] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    checkAdminAccess();
  }, []);

  const checkAdminAccess = async () => {
    setLoading(true);
    setError("");

    try {
      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (userError) throw userError;

      if (!userData.user) {
        window.location.assign("/login");
        return;
      }

      const { data: adminResult, error: adminError } =
        await supabase.rpc("is_admin");

      if (adminError) throw adminError;

      if (!adminResult) {
        setIsAdmin(false);
        setLoading(false);
        return;
      }

      setIsAdmin(true);
      await fetchOrders();
    } catch (err) {
      console.error("Admin access error:", err);
      setError("Unable to verify administrator access. Please try again.");
      setLoading(false);
    }
  };

  const fetchOrders = async () => {
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Orders fetch error:", error);
      setError("Unable to load customer orders. Please refresh the page.");
    } else {
      setOrders(data || []);
    }

    setLoading(false);
  };

  const handleStatusChange = async (orderId, newStatus) => {
    setUpdatingOrderId(orderId);
    setError("");

    const { data, error } = await supabase
      .from("orders")
      .update({ status: newStatus })
      .eq("id", orderId)
      .select()
      .single();

    if (error) {
      console.error("Order status update error:", error);
      setError("Could not update this order status. Please try again.");
    } else {
      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          order.id === orderId ? data : order
        )
      );

      setSelectedOrder((previousOrder) =>
        previousOrder?.id === orderId ? data : previousOrder
      );
    }

    setUpdatingOrderId(null);
  };

  const formatPrice = (amount) => {
    return `₦${Number(amount || 0).toLocaleString("en-NG", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString("en-NG", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  };

  const getOrderReference = (id) => {
    return `SNK-${id.slice(0, 8).toUpperCase()}`;
  };

  const totalOrders = orders.length;

  const pendingOrders = orders.filter(
    (order) => order.status === "Pending"
  ).length;

  const processingOrders = orders.filter(
    (order) => order.status === "Processing"
  ).length;

  const completedOrders = orders.filter(
    (order) => order.status === "Completed"
  ).length;

  const outForDeliveryOrders = orders.filter(
    (order) => order.status === "Out for Delivery"
  ).length;

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="admin-loading">
          <div className="admin-spinner"></div>
          <p>Loading your admin dashboard...</p>
        </div>
      </>
    );
  }

  if (!isAdmin) {
    return (
      <>
        <Navbar />
        <div className="admin-access-denied">
          <div className="admin-access-icon">🔒</div>
          <h2>Access Restricted</h2>
          <p>
            You do not have permission to access the Snackk It
            Admin Dashboard.
          </p>
          <a href="/">Return to Home</a>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="admin-page">
        <div className="admin-container">

          {/* Dashboard Heading */}
          <div className="admin-heading">
            <div>
              <span className="admin-eyebrow">SNACKK IT MANAGEMENT</span>
              <h1>Admin Dashboard</h1>
              <p>Manage customer orders and keep everything running smoothly.</p>
            </div>

            <button
              type="button"
              className="admin-refresh-btn"
              onClick={fetchOrders}
            >
              ↻ Refresh Orders
            </button>
          </div>

          {error && (
            <div className="admin-error">
              {error}
            </div>
          )}

          {/* Dashboard Statistics */}
          <section className="admin-stats">

            <div className="admin-stat-card">
              <span className="admin-stat-label">Total Orders</span>
              <strong>{totalOrders}</strong>
              <span className="admin-stat-description">
                All customer orders
              </span>
            </div>

            <div className="admin-stat-card pending-card">
              <span className="admin-stat-label">Pending</span>
              <strong>{pendingOrders}</strong>
              <span className="admin-stat-description">
                Awaiting attention
              </span>
            </div>

            <div className="admin-stat-card processing-card">
              <span className="admin-stat-label">Processing</span>
              <strong>{processingOrders}</strong>
              <span className="admin-stat-description">
                Being prepared
              </span>
            </div>

            <div className="admin-stat-card delivery-card">
              <span className="admin-stat-label">Out for Delivery</span>
              <strong>{outForDeliveryOrders}</strong>
              <span className="admin-stat-description">
                On the way to customers
              </span>
            </div>

            <div className="admin-stat-card completed-card">
              <span className="admin-stat-label">Completed</span>
              <strong>{completedOrders}</strong>
              <span className="admin-stat-description">
                Successfully delivered
              </span>
            </div>

          </section>

          {/* Orders Table */}
          <section className="admin-orders-section">

            <div className="admin-section-heading">
              <div>
                <h2>Customer Orders</h2>
                <p>View and manage all orders placed on Snackk It.</p>
              </div>

              <span className="admin-order-count">
                {totalOrders} {totalOrders === 1 ? "Order" : "Orders"}
              </span>
            </div>

            {orders.length === 0 ? (
              <div className="admin-empty">
                <span>📦</span>
                <h3>No Orders Yet</h3>
                <p>Customer orders will appear here when they are placed.</p>
              </div>
            ) : (
              <div className="admin-table-wrapper">
                <table className="admin-orders-table">
                  <thead>
                    <tr>
                      <th>Order Reference</th>
                      <th>Customer</th>
                      <th>Date</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th>Details</th>
                    </tr>
                  </thead>

                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id}>
                        <td className="admin-order-reference">
                          {getOrderReference(order.id)}
                        </td>

                        <td>{order.full_name}</td>

                        <td>{formatDate(order.created_at)}</td>

                        <td className="admin-order-price">
                          {formatPrice(order.total)}
                        </td>

                        <td>
                          <select
                            className={`admin-status-select ${order.status
                              ?.toLowerCase()
                              .replace(/\s+/g, "-")}`}
                            value={order.status}
                            disabled={updatingOrderId === order.id}
                            onChange={(event) =>
                              handleStatusChange(
                                order.id,
                                event.target.value
                              )
                            }
                          >
                            {ORDER_STATUSES.map((status) => (
                              <option key={status} value={status}>
                                {status}
                              </option>
                            ))}
                          </select>

                          {updatingOrderId === order.id && (
                            <span className="admin-updating">
                              Saving...
                            </span>
                          )}
                        </td>

                        <td>
                          <button
                            type="button"
                            className="admin-view-btn"
                            onClick={() => setSelectedOrder(order)}
                          >
                            View Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

          </section>
        </div>
      </main>

      {/* Order Details Popup */}
      {selectedOrder && (
        <div
          className="admin-modal-overlay"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="admin-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="admin-modal-header">
              <div>
                <span className="admin-eyebrow">ORDER INFORMATION</span>
                <h2>{getOrderReference(selectedOrder.id)}</h2>
                <p>{formatDate(selectedOrder.created_at)}</p>
              </div>

              <button
                type="button"
                className="admin-modal-close"
                aria-label="Close order details"
                onClick={() => setSelectedOrder(null)}
              >
                ×
              </button>
            </div>

            <div className="admin-modal-content">

              <section className="admin-modal-section">
                <h3>Customer Information</h3>

                <div className="admin-detail-row">
                  <span>Full Name</span>
                  <strong>{selectedOrder.full_name}</strong>
                </div>

                <div className="admin-detail-row">
                  <span>Phone Number</span>
                  <strong>{selectedOrder.phone}</strong>
                </div>

                <div className="admin-detail-row">
                  <span>Delivery Address</span>
                  <strong>{selectedOrder.delivery_address}</strong>
                </div>

                {selectedOrder.note && (
                  <div className="admin-detail-row">
                    <span>Order Note</span>
                    <strong>{selectedOrder.note}</strong>
                  </div>
                )}
              </section>

              <section className="admin-modal-section">
                <h3>Ordered Products</h3>

                <div className="admin-modal-products">
                  {(selectedOrder.items || []).map((item, index) => (
                    <div
                      className="admin-modal-product"
                      key={item.product_id || index}
                    >
                      <div>
                        <strong>{item.name}</strong>
                        <span>
                          {item.quantity} × {formatPrice(item.price)}
                        </span>
                      </div>

                      <strong>
                        {formatPrice(item.price * item.quantity)}
                      </strong>
                    </div>
                  ))}
                </div>
              </section>

              <section className="admin-modal-total">
                <span>Order Total</span>
                <strong>{formatPrice(selectedOrder.total)}</strong>
              </section>

              <section className="admin-modal-section">
                <h3>Update Order Status</h3>

                <select
                  className={`admin-status-select ${selectedOrder.status
                    ?.toLowerCase()
                    .replace(/\s+/g, "-")}`}
                  value={selectedOrder.status}
                  disabled={updatingOrderId === selectedOrder.id}
                  onChange={(event) =>
                    handleStatusChange(
                      selectedOrder.id,
                      event.target.value
                    )
                  }
                >
                  {ORDER_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>

                {updatingOrderId === selectedOrder.id && (
                  <span className="admin-updating">
                    Saving status...
                  </span>
                )}
              </section>

            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Admin;