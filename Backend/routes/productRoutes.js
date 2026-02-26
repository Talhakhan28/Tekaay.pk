import express from "express";
import {
  createProduct,
  getProducts,
  updateProduct,
  deleteProduct,
  getProductsByCategory,
  getSingleProduct,
  getMyProducts,
  searchProducts
} from "../controllers/productController.js";


import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/search", searchProducts);

router.route("/")
  .get(getProducts)
  .post(protect, admin, createProduct);

// 🔥 MUST COME BEFORE /:id
router.get("/myproducts", protect, getMyProducts);

router.route("/:id")
  .get(getSingleProduct)
  .put(protect, admin, updateProduct)
  .delete(protect, admin, deleteProduct);

router.get("/category/:category", getProductsByCategory);

export default router;
