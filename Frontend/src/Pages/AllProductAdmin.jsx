import React, { useContext, useEffect, useState } from "react";
import ProductContext from "../Context/ProductContext/ProductContext";

const filters = ["all", "approved", "rejected", "pending"];

const AllProductAdmin = () => {
  const {
    adminProducts,
    getAllProductsAdmin,
    approveProduct,
    rejectProduct,
    loading,
  } = useContext(ProductContext);

  const [activeFilter, setActiveFilter] = useState("all");
  const [rejectId, setRejectId] = useState(null);
  const [reason, setReason] = useState("");

  useEffect(() => {
    getAllProductsAdmin();
    // eslint-disable-next-line
  }, []);

  const filteredProducts = adminProducts.filter((product) => {
    if (activeFilter === "all") return true;
    return product.status === activeFilter;
  });

  const handleApprove = async (id) => {
    const success = await approveProduct(id);
    if (success) getAllProductsAdmin();
  };

  const handleReject = async () => {
    if (!reason.trim()) return;

    const success = await rejectProduct(rejectId, reason);
    if (success) {
      setRejectId(null);
      setReason("");
      getAllProductsAdmin();
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pb-28 pt-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">
          All Products (Admin)
        </h1>
        <p className="mt-2 text-sm text-zinc-500">
          Review, approve, or reject products across the platform.
        </p>
      </div>

      {/* Filters */}
      <div className="mb-8 flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`rounded-full px-4 py-1.5 text-xs font-medium capitalize transition
              ${
                activeFilter === filter
                  ? "bg-black text-white"
                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
              }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Content */}
      {loading ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="h-72 animate-pulse rounded-2xl bg-zinc-200"
            />
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="mt-20 text-center text-sm text-zinc-500">
          No products found.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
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
                  {product.status}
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

                {product.status === "pending" && (
                  <div className="flex gap-2 pt-2">
                    <button
                      onClick={() => handleApprove(product._id)}
                      className="flex-1 rounded-xl bg-black px-3 py-2 text-xs font-medium text-white hover:bg-zinc-800"
                    >
                      Approve
                    </button>

                    <button
                      onClick={() => setRejectId(product._id)}
                      className="flex-1 rounded-xl border px-3 py-2 text-xs font-medium hover:bg-zinc-100"
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Reject Modal */}
      {rejectId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6">
            <h2 className="text-lg font-semibold">Reject Product</h2>
            <p className="mt-1 text-sm text-zinc-500">
              Please provide a reason for rejection.
            </p>

            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows="4"
              className="mt-4 w-full rounded-xl border px-4 py-3 text-sm focus:ring-2 focus:ring-black/20"
            />

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => {
                  setRejectId(null);
                  setReason("");
                }}
                className="rounded-xl px-4 py-2 text-sm text-zinc-600 hover:bg-zinc-100"
              >
                Cancel
              </button>

              <button
                onClick={handleReject}
                className="rounded-xl bg-black px-5 py-2 text-sm text-white hover:bg-zinc-800"
              >
                Reject
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllProductAdmin;
