import { useState } from "react";
import API from "../api/axios";
import "./CreateOrder.css";

export default function CreateOrder() {
  const [product, setProduct] = useState("");

  const handleCreate = async () => {
    try {
      await API.post("/orders", { product_name: product });

      alert("Order Created ✅");
      setProduct("");
    } catch {
      alert("Error ❌");
    }
  };

  return (
    <div className="create">
      <h2>Create Order</h2>

      <input
        type="text"
        placeholder="Product name"
        value={product}
        onChange={(e) => setProduct(e.target.value)}
      />

      <button onClick={handleCreate}>Create</button>
    </div>
  );
}