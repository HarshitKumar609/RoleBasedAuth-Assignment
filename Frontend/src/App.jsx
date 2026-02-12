import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AuthPage from "./Pages/AuthPage";
import Home from "./Pages/Home";
import AuthState from "./Context/AuthContext/AuthState";
import { Toaster } from "react-hot-toast";
import Navbar from "./Components/Navbar";
import ProductState from "./Context/ProductContext/ProductState";
import AddProduct from "./Pages/AddProduct";
import PendingRequest from "./Pages/PendingRequest";
import AllProductByUser from "./Pages/AllProductByUser";
import EditProduct from "./Pages/EditProduct";
import AllProductAdmin from "./Pages/AllProductAdmin";

const App = () => {
  return (
    <AuthState>
      <ProductState>
        <Toaster />
        <Router>
          <Navbar />
          <Routes>
            {/* Public */}
            <Route path="/" element={<Home />} />

            {/* User */}
            <Route path="/add-product" element={<AddProduct />} />
            <Route path="/my-products" element={<AllProductByUser />} />
            <Route path="/edit-product/:id" element={<EditProduct />} />

            {/* Admin */}
            <Route
              path="/admin/pending-products"
              element={<PendingRequest />}
            />
            <Route
              path="/admin/approved-products"
              element={<AllProductAdmin />}
            />

            <Route path="/auth" element={<AuthPage />} />
          </Routes>
        </Router>
      </ProductState>
    </AuthState>
  );
};

export default App;
