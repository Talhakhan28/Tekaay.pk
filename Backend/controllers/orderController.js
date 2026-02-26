import Order from "../models/Order.js";
import Cart from "../models/Cart.js";

export const createOrder = async (req, res) => {
  try {
    const { shippingAddress, contactNumber } = req.body;

    if (!shippingAddress?.trim() || !contactNumber?.trim()) {
      return res.status(400).json({ message: "Address and contact are required" });
    }

    const cartItems = await Cart.find({ user: req.user._id }).populate("product");

    if (cartItems.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const orderItems = cartItems.map(item => ({
      product: item.product._id,
      qty: item.qty,
    }));

    const totalPrice = cartItems.reduce(
      (acc, item) => acc + item.product.price * item.qty,
      0
    );

    const order = await Order.create({
      user: req.user._id,
      orderItems,
      totalPrice,
      shippingAddress: shippingAddress.trim(),
      contactNumber: contactNumber.trim(),
      orderStatus: "Ordered, delivery in progress",
    });

    // 🔥 CLEAR CART AFTER ORDER
    await Cart.deleteMany({ user: req.user._id });

    res.status(201).json(order);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate("orderItems.product")
      .sort({ createdAt: -1 });

    res.json(orders);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "username email")
      .populate("orderItems.product")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
