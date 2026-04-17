import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  product_name: String,
  status: {
    type: String,
    enum: ["Placed", "Packed", "Shipped", "Delivered"],
    default: "Placed",
  },
});

export default mongoose.model("Order", orderSchema);