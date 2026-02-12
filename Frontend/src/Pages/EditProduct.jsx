import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ProductContext from "../Context/ProductContext/ProductContext";

const categories = [
  "general",
  "electronics",
  "clothing",
  "books",
  "home",
  "beauty",
  "other",
];

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { myProducts, getMyProducts, updateProduct, loading } =
    useContext(ProductContext);

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (myProducts.length === 0) {
      getMyProducts();
    }
  }, []);

  useEffect(() => {
    const product = myProducts.find((p) => p._id === id);
    if (!product) return;

    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
    });

    setPreview(product.coverImage);
  }, [myProducts, id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("description", form.description);
    formData.append("price", form.price);
    formData.append("category", form.category);

    if (image) {
      formData.append("coverImage", image);
    }

    const success = await updateProduct(id, formData);
    if (success) {
      navigate("/my-products");
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 pb-28 pt-10">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight">Edit Product</h1>
        <p className="mt-2 text-sm text-zinc-500">
          Updating a product will send it for re-approval.
        </p>
      </div>

      {/* Form */}
      <div className="rounded-3xl border bg-white p-6 shadow-sm sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="mb-1 block text-sm font-medium">
              Product Name
            </label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full rounded-xl border px-4 py-3 text-sm focus:ring-2 focus:ring-black/20"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              Description
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows="4"
              required
              className="w-full resize-none rounded-xl border px-4 py-3 text-sm focus:ring-2 focus:ring-black/20"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium">
                Price (₹)
              </label>
              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                required
                className="w-full rounded-xl border px-4 py-3 text-sm focus:ring-2 focus:ring-black/20"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Category</label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                required
                className="w-full rounded-xl border bg-white px-4 py-3 text-sm focus:ring-2 focus:ring-black/20"
              >
                <option value="">Select category</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Product Image
            </label>

            <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center hover:border-black/40">
              {preview ? (
                <img
                  src={preview}
                  alt="Preview"
                  className="h-40 rounded-xl object-contain"
                />
              ) : (
                <p className="text-sm text-zinc-500">Click to upload image</p>
              )}

              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="rounded-xl px-5 py-2.5 text-sm text-zinc-600 hover:bg-zinc-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-black px-6 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-50"
            >
              {loading ? "Updating..." : "Update Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProduct;
