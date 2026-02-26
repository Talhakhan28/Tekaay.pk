import Cart from "../models/Cart.js";

export const addToCart = async (req, res) => {
  try {
    const { productId, qty } = req.body;

    const itemExists = await Cart.findOne({
      user: req.user._id,
      product: productId,
    });

    if (itemExists) {
      itemExists.qty += qty || 1;
      const updatedItem = await itemExists.save();
      return res.json(updatedItem);
    }

    const cartItem = await Cart.create({
      user: req.user._id,
      product: productId,
      qty: qty || 1,
    });

    res.status(201).json(cartItem);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const getMyCart = async (req, res) => {
  try {
    const cartItems = await Cart.find({ user: req.user._id })
      .populate("product");

    res.json(cartItems);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const removeFromCart = async (req, res) => {
  try {
    const item = await Cart.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    if (item.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    await item.deleteOne();

    res.json({ message: "Item removed" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
