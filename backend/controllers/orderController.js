import Order from "../models/Order.js";

export const createOrder = async (req, res) => {
  const order = new Order(req.body);
  await order.save();
  res.json(order);
};

export const getOrders = async (req, res) => {
  const orders = await Order.find();
  res.json(orders);
};

export const updateOrder = async (req, res) => {
  const { status } = req.body;

  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true }
  );

  res.json(order);
};