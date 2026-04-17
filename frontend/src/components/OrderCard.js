import "./OrderCard.css";

export default function OrderCard({ order, update }) {
  const nextStatus = {
    Placed: "Packed",
    Packed: "Shipped",
    Shipped: "Delivered",
  };

  return (
    <div className="card">
      <h3>{order.product_name}</h3>

      <span className={`status ${order.status.toLowerCase()}`}>
        {order.status}
      </span>

      {order.status !== "Delivered" && (
        <button onClick={() => update(order.id, nextStatus[order.status])}>
          Next
        </button>
      )}
    </div>
  );
}