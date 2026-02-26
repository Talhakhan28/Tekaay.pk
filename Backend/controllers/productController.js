import Product from "../models/Product.js";


// ✅ Create Product
export const createProduct = async (req, res) => {
  try {
    const { name, price, description, image, category } = req.body;

    const product = new Product({
      name,
      price,
      description,
      image,
      category,
      user: req.user._id, // From middleware 🔥
    });

    const createdProduct = await product.save();

    res.status(201).json(createdProduct);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// ✅ Get All Products
export const getProducts = async (req, res) => {
  try {
    const pageSize = 10; // Products per page 😌
    const page = Number(req.query.page) || 1;

    const count = await Product.countDocuments();

    const products = await Product.find()
      .limit(pageSize)
      .skip(pageSize * (page - 1));

    res.json({
      products,
      page,
      pages: Math.ceil(count / pageSize),
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


//UPDATE

export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // 🔥 PERMISSION LOGIC
    if (product.user.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(401).json({ message: "Not authorized" });
    }

    product.name = req.body.name || product.name;
    product.price = req.body.price || product.price;
    product.description = req.body.description || product.description;
    product.image = req.body.image || product.image;
    product.category = req.body.category || product.category;

    const updatedProduct = await product.save();

    res.json(updatedProduct);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// DELETE

export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // 🔥 PERMISSION LOGIC
    if (product.user.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(401).json({ message: "Not authorized" });
    }

    await product.deleteOne();

    res.json({ message: "Product removed" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// GET PRODUCT BY CATEGORY

export const getProductsByCategory = async (req, res) => {
  try {
    const products = await Product.find({
      category: req.params.category,
    });

    res.json(products);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


//GET SINGLE PRODUCT

export const getSingleProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate("user", "username email");

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


//GET MY PRODUCT

export const getMyProducts = async (req, res) => {
  try {
    let products;

    // 🔥 ADMIN → See All Products
    if (req.user.role === "admin") {
      products = await Product.find();
    } 
    // 🔥 USER → See Own Products Only
    else {
      products = await Product.find({ user: req.user._id });
    }

    res.json(products);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// SEARCH PRODUCT

export const searchProducts = async (req, res) => {
  try {
    const keyword = req.query.keyword
      ? {
          name: {
            $regex: req.query.keyword,
            $options: "i", // Case insensitive 😌
          },
        }
      : {};

    const products = await Product.find(keyword);

    res.json(products);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
