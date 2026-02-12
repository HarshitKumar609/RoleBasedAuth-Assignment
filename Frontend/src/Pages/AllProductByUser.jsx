import React, { useContext, useEffect } from "react";
import ProductContext from "../Context/ProductContext/ProductContext";
import { useNavigate } from "react-router-dom";

const AllProductByUser = () => {
  const { myProducts, getMyProducts, deleteProduct, loading } =
    useContext(ProductContext);

  const navigate = useNavigate();

  useEffect(() => {
    getMyProducts();
    // eslint-disable-next-line
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?",
    );
    if (!confirmed) return;

    const success = await deleteProduct(id);
    if (success) getMyProducts();
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-28 pt-10">
      {/* Header */}
      <div className="mb-10 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Products</h1>
          <p className="mt-2 text-sm text-zinc-500">
            Manage your submitted products and track their status.
          </p>
        </div>

        <button
          onClick={() => navigate("/add-product")}
          className="rounded-xl bg-black px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800"
        >
          + Add Product
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="h-72 animate-pulse rounded-2xl bg-zinc-200"
            />
          ))}
        </div>
      ) : myProducts.length === 0 ? (
        <div className="mt-20 text-center text-sm text-zinc-500">
          You haven’t added any products yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {myProducts.map((product) => (
            <div
              key={product._id}
              className="overflow-hidden rounded-2xl border bg-white shadow-sm"
            >
              <div className="relative aspect-square bg-zinc-100">
                <img
                  src={product.coverImage}
                  alt={product.name}
                  className="h-full w-full object-contain"
                />

                <span
                  className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[10px] font-medium uppercase tracking-wide
                    ${
                      product.status === "approved"
                        ? "bg-green-600 text-white"
                        : product.status === "rejected"
                          ? "bg-red-600 text-white"
                          : "bg-yellow-500 text-white"
                    }`}
                >
                  {product.status || "pending"}
                </span>
              </div>

              <div className="space-y-3 p-4">
                <h3 className="truncate text-sm font-semibold">
                  {product.name}
                </h3>

                <div className="flex items-center justify-between text-xs">
                  <span className="capitalize text-zinc-500">
                    {product.category}
                  </span>
                  <span className="font-semibold">₹{product.price}</span>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    onClick={() => navigate(`/edit-product/${product._id}`)}
                    className="flex-1 rounded-xl border px-3 py-2 text-xs font-medium hover:bg-zinc-100"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(product._id)}
                    className="flex-1 rounded-xl bg-red-600 px-3 py-2 text-xs font-medium text-white hover:bg-red-700"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllProductByUser;
