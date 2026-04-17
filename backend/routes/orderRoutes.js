import express from "express";
import {
  createOrder,
  getOrders,
  updateOrder,
} from "../controllers/orderController.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", auth, createOrder);
router.get("/", auth, getOrders);
router.put("/:id", auth, updateOrder);
router.put("/orders/:id", auth, updateOrder);

export default router;