import express from "express";
import {
  createProduct,
  updateProduct,
  deleteProduct,
  getMyProducts,
  getPendingProducts,
  approveProduct,
  rejectProduct,
  getApprovedProducts,
  getAllProductsAdmin,
} from "../controller/productController.js";

import { protect, authorizeRoles } from "../middleware/authMiddleware.js";
import { upload } from "../middleware/multer.js";
import { validate } from "../middleware/validate.js";

import {
  createProductValidation,
  updateProductValidation,
} from "../validators/product.validator.js";

const router = express.Router();

/* ---------------- PUBLIC ROUTES ---------------- */

// Get all approved products (public)
router.get("/public", getApprovedProducts);

/* ---------------- USER ROUTES ---------------- */

// Create product
router.post(
  "/",
  protect,
  authorizeRoles("user"),
  upload.single("coverImage"),
  createProductValidation,
  validate,
  createProduct,
);

// Get user's own products
router.get("/my", protect, authorizeRoles("user"), getMyProducts);

// Update product
router.put(
  "/:id",
  protect,
  authorizeRoles("user"),
  upload.single("coverImage"),
  updateProductValidation,
  validate,
  updateProduct,
);

// Delete product
router.delete("/:id", protect, authorizeRoles("user"), deleteProduct);

/* ---------------- ADMIN ROUTES ---------------- */

// Get pending products
router.get(
  "/admin/pending",
  protect,
  authorizeRoles("admin"),
  getPendingProducts,
);

// Approve product
router.put(
  "/admin/:id/approve",
  protect,
  authorizeRoles("admin"),
  approveProduct,
);

// Reject product
router.put(
  "/admin/:id/reject",
  protect,
  authorizeRoles("admin"),
  rejectProduct,
);

// Get all products (admin)
router.get("/admin/all", protect, authorizeRoles("admin"), getAllProductsAdmin);

export default router;
