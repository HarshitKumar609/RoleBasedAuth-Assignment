// ProductState.jsx
import React, { useState, useContext } from "react";
import ProductContext from "./ProductContext";
import AuthContext from "../AuthContext/AuthContext";
import toast from "react-hot-toast";

const API_URL = import.meta.env.VITE_API_URL;

const ProductState = ({ children }) => {
  const { token } = useContext(AuthContext);

  const [products, setProducts] = useState([]);
  const [myProducts, setMyProducts] = useState([]);
  const [pendingProducts, setPendingProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [adminProducts, setAdminProducts] = useState([]);

  // Auth header helper
  const authHeader = () => ({
    Authorization: `Bearer ${token}`,
  });

  /* ---------------- PUBLIC ---------------- */

  // Get all approved products (public)
  const getApprovedProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/v1/products/public`);
      const data = await res.json();

      if (!res.ok) {
        toast.error("Failed to fetch products");
        return;
      }

      setProducts(data);
    } catch (error) {
      toast.error("Error fetching products");
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- USER ---------------- */

  // Create product
  const createProduct = async (formData) => {
    try {
      const res = await fetch(`${API_URL}/api/v1/products`, {
        method: "POST",
        headers: authHeader(), // multipart → NO content-type
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Product creation failed");
        return false;
      }

      toast.success("Product submitted for review");
      return true;
    } catch (error) {
      toast.error("Error creating product");
      return false;
    }
  };

  // Get User's products
  const getMyProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/v1/products/my`, {
        headers: authHeader(),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error("Failed to fetch your products");
        return;
      }

      setMyProducts(data);
    } catch (error) {
      toast.error("Error fetching your products");
    } finally {
      setLoading(false);
    }
  };

  // Update product
  const updateProduct = async (productId, formData) => {
    try {
      const res = await fetch(`${API_URL}/api/v1/products/${productId}`, {
        method: "PUT",
        headers: authHeader(),
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Update failed");
        return false;
      }

      toast.success("Product updated & sent for re-approval");
      return true;
    } catch (error) {
      toast.error("Error updating product");
      return false;
    }
  };

  // Delete product
  const deleteProduct = async (productId) => {
    try {
      const res = await fetch(`${API_URL}/api/v1/products/${productId}`, {
        method: "DELETE",
        headers: authHeader(),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Delete failed");
        return false;
      }

      toast.success("Product deleted");
      return true;
    } catch (error) {
      toast.error("Error deleting product");
      return false;
    }
  };

  /* ---------------- ADMIN ---------------- */

  // Get pending products
  const getPendingProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/v1/products/admin/pending`, {
        headers: authHeader(),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error("Failed to fetch pending products");
        return;
      }

      setPendingProducts(data);
    } catch (error) {
      toast.error("Error fetching pending products");
    } finally {
      setLoading(false);
    }
  };

  // Approve product
  const approveProduct = async (productId) => {
    try {
      const res = await fetch(
        `${API_URL}/api/v1/products/admin/${productId}/approve`,
        {
          method: "PUT",
          headers: authHeader(),
        },
      );

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Approval failed");
        return false;
      }

      toast.success("Product approved");
      return true;
    } catch (error) {
      toast.error("Error approving product");
      return false;
    }
  };

  // Reject product
  const rejectProduct = async (productId, reason) => {
    try {
      const res = await fetch(
        `${API_URL}/api/v1/products/admin/${productId}/reject`,
        {
          method: "PUT",
          headers: {
            ...authHeader(),
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ reason }),
        },
      );

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Rejection failed");
        return false;
      }

      toast.success("Product rejected");
      return true;
    } catch (error) {
      toast.error("Error rejecting product");
      return false;
    }
  };

  /* ---------------- ADMIN ---------------- */

  // Get ALL products (approved, rejected, pending)
  const getAllProductsAdmin = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/v1/products/admin/all`, {
        headers: authHeader(),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error("Failed to fetch all products");
        return;
      }

      setAdminProducts(data);
    } catch (error) {
      toast.error("Error fetching all products");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        myProducts,
        pendingProducts,
        loading,
        getApprovedProducts,
        createProduct,
        getMyProducts,
        updateProduct,
        deleteProduct,
        getPendingProducts,
        approveProduct,
        rejectProduct,
        adminProducts,
        getAllProductsAdmin,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export default ProductState;
