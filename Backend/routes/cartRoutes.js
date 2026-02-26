import express from "express";
import {
  addToCart,
  getMyCart,
  removeFromCart
} from "../controllers/cartController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/")
  .post(protect, addToCart)
  .get(protect, getMyCart);

router.route("/:id")
  .delete(protect, removeFromCart);

export default router;
