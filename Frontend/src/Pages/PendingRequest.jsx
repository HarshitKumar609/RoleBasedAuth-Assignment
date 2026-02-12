import React, { useContext, useEffect, useState } from "react";
import ProductContext from "../Context/ProductContext/ProductContext";

const PendingRequest = () => {
  const {
    pendingProducts,
    getPendingProducts,
    approveProduct,
    rejectProduct,
    loading,
  } = useContext(ProductContext);

  const [rejectId, setRejectId] = useState(null);
  const [reason, setReason] = useState("");

  useEffect(() => {
    getPendingProducts();
    // eslint-disable-next-line
  }, []);

  const handleApprove = async (id) => {
    const success = await approveProduct(id);
    if (success) getPendingProducts();
  };

  const handleReject = async () => {
    if (!reason.trim()) return;

    const success = await rejectProduct(rejectId, reason);
    if (success) {
      setRejectId(null);
      setReason("");
      getPendingProducts();
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-28 pt-10">
      {/* Header */}
      <div className="mb-10 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Pending Requests
          </h1>
          <p className="mt-2 text-sm text-zinc-500">
            Review and approve products submitted by sellers.
          </p>
        </div>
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
      ) : pendingProducts.length === 0 ? (
        <div className="mt-20 text-center text-sm text-zinc-500">
          No pending requests 🎉
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pendingProducts.map((product) => (
            <div
              key={product._id}
              className="overflow-hidden rounded-2xl border bg-white shadow-sm"
            >
              <div className="aspect-square bg-zinc-100">
                <img
                  src={product.coverImage}
                  alt={product.name}
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="space-y-3 p-4">
                <div>
                  <h3 className="truncate text-sm font-semibold">
                    {product.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-zinc-500">
                    {product.description}
                  </p>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="rounded-full bg-zinc-100 px-3 py-1 capitalize text-zinc-600">
                    {product.category}
                  </span>
                  <span className="font-semibold">₹{product.price}</span>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    onClick={() => handleApprove(product._id)}
                    className="flex-1 rounded-xl bg-black px-3 py-2 text-xs font-medium text-white transition hover:bg-zinc-800"
                  >
                    Approve
                  </button>

                  <button
                    onClick={() => setRejectId(product._id)}
                    className="flex-1 rounded-xl border px-3 py-2 text-xs font-medium text-zinc-600 hover:bg-zinc-100"
                  >
                    Reject
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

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

export default PendingRequest;
