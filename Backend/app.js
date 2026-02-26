import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import authRoutes from "./routes/AuthRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import path from "path";
import uploadRoutes from "./routes/uploadRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";




dotenv.config();

const app = express();

// Middleware
app.use(express.json());

app.use(cors());
app.use("/api/orders", orderRoutes);

app.use("/api/cart", cartRoutes);

app.use("/api/upload", uploadRoutes);

app.use("/uploads", express.static("uploads"));
app.use("/api/products", productRoutes);

app.use("/api/auth", authRoutes);
// Routes
app.use("/api/auth", authRoutes);

import { protect } from "./middleware/authMiddleware.js";

app.get("/api/protected", protect, (req, res) => {
  res.json(req.user);
});


// Test Route
app.get("/", (req, res) => {
  res.send("Tekaay API Running...");
});

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => console.log(err));
