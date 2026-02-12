import Product from "../model/product.model.js";
import { uploadOnCloudinary } from "../utils/Cloudinary.js";

//USER: Create product

export const createProduct = async (req, res) => {
  try {
    const { name, description, price, category } = req.body;

    if (!name || !description || !price || !category) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (!req.file?.path) {
      return res.status(400).json({ message: "Cover image is required" });
    }

    const uploadedImage = await uploadOnCloudinary(req.file.path);
    if (!uploadedImage?.url) {
      return res.status(500).json({ message: "Image upload failed" });
    }

    const product = await Product.create({
      name,
      description,
      price,
      category,
      coverImage: uploadedImage.url,
      sellerId: req.user.id,
    });

    res.status(201).json({
      message: "Product created and sent for review",
      product,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error creating product" });
  }
};

// Update product
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (product.sellerId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    if (req.file?.path) {
      const uploadedImage = await uploadOnCloudinary(req.file.path);
      if (!uploadedImage?.url) {
        return res.status(500).json({ message: "Image upload failed" });
      }
      product.coverImage = uploadedImage.url;
    }

    const { name, description, price, category } = req.body;
    if (name) product.name = name;
    if (description) product.description = description;
    if (price !== undefined) product.price = price;
    if (category) product.category = category;

    //  key business rule
    if (product.status !== "pending") {
      product.status = "pending";
      product.rejectionReason = null;
    }

    await product.save();

    res.status(200).json({
      message: "Product updated and sent for re-approval",
      product,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error updating product" });
  }
};

// Delete product
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (product.sellerId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await product.deleteOne();

    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting product" });
  }
};

// User route to get all their products (pending, approved, rejected)
export const getMyProducts = async (req, res) => {
  try {
    const products = await Product.find({ sellerId: req.user.id }).sort({
      createdAt: -1,
    });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: "Error fetching products" });
  }
};

// Admin route to get all pending products with seller info (email, username)
export const getPendingProducts = async (req, res) => {
  try {
    const products = await Product.find({ status: "pending" }).populate(
      "sellerId",
      "email userName",
    );

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: "Error fetching pending products" });
  }
};

// Admin can approve without reason, or with reason
export const approveProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    product.status = "approved";
    product.rejectionReason = null;

    await product.save();

    res.status(200).json({ message: "Product approved", product });
  } catch (error) {
    res.status(500).json({ message: "Error approving product" });
  }
};

// Admin can reject with reason, or without reason
export const rejectProduct = async (req, res) => {
  try {
    const { reason } = req.body;

    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    product.status = "rejected";
    product.rejectionReason = reason || "Not specified";

    await product.save();

    res.status(200).json({ message: "Product rejected", product });
  } catch (error) {
    res.status(500).json({ message: "Error rejecting product" });
  }
};

// Admin route to get ALL products
export const getAllProductsAdmin = async (req, res) => {
  try {
    const products = await Product.find()
      .populate("sellerId", "email userName")
      .sort({ createdAt: -1 });

    res.status(200).json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching all products" });
  }
};

// public route to get all approved products
export const getApprovedProducts = async (req, res) => {
  try {
    const products = await Product.find({ status: "approved" }).sort({
      createdAt: -1,
    });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: "Error fetching products" });
  }
};
