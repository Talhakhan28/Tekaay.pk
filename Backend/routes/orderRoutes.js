import express from "express";
import {
  createOrder,
  getMyOrders,
  getAllOrders
} from "../controllers/orderController.js";

import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/")
  .post(protect, createOrder)
  .get(protect, getMyOrders);

router.get("/all", protect, admin, getAllOrders);

export default router;
