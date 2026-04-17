import { useEffect, useState } from "react";
import API from "../api/axios";
import Stepper from "../components/Stepper";
import "./Orders.css";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔄 Fetch orders
  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await API.get("/orders");
      setOrders(res.data);
    } catch (err) {
      console.error(err);
      alert("Error fetching orders ❌");
    } finally {
      setLoading(false);
    }
  };

  // 🔄 Update status
  const updateStatus = async (id, status) => {
    try {
      await API.put(`/orders/${id}`, { status });
      fetchOrders();
    } catch (err) {
      console.error(err);
      alert("Error updating status ❌");
    }
  };

  // ⏳ Loading UI
  if (loading) {
    return <h3 style={{ textAlign: "center" }}>Loading...</h3>;
  }

  return (
    <div className="orders">
      <h2>Orders</h2>

      {orders.length === 0 ? (
        <p style={{ textAlign: "center" }}>No orders yet 📦</p>
      ) : (
        orders.map((o) => (
          <div key={o._id} className="order-card">
            <h3>{o.product_name}</h3>
            <p>Status: {o.status}</p>

            <Stepper currentStatus={o.status} />

            <div className="btn-group">
              <button onClick={() => updateStatus(o._id, "Packed")}>
                Packed
              </button>
              <button onClick={() => updateStatus(o._id, "Shipped")}>
                Shipped
              </button>
              <button onClick={() => updateStatus(o._id, "Delivered")}>
                Delivered
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}