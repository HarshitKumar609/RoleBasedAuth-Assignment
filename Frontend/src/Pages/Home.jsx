import React, { useContext, useEffect, useMemo, useState } from "react";
import ProductContext from "../Context/ProductContext/ProductContext";
import AuthContext from "../Context/AuthContext/AuthContext";

const categories = [
  "all",
  "general",
  "electronics",
  "clothing",
  "books",
  "home",
  "beauty",
  "other",
];

const Home = () => {
  const { products, getApprovedProducts, loading } = useContext(ProductContext);
  const { user } = useContext(AuthContext);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sortBy, setSortBy] = useState("latest");

  useEffect(() => {
    getApprovedProducts();
    // eslint-disable-next-line
  }, []);

  const filteredProducts = useMemo(() => {
    return [...products]
      .filter(
        (p) =>
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.description.toLowerCase().includes(search.toLowerCase()),
      )
      .filter((p) => category === "all" || p.category === category)
      .sort((a, b) => {
        if (sortBy === "latest")
          return new Date(b.createdAt) - new Date(a.createdAt);
        if (sortBy === "oldest")
          return new Date(a.createdAt) - new Date(b.createdAt);
        if (sortBy === "priceLow") return a.price - b.price;
        if (sortBy === "priceHigh") return b.price - a.price;
        return 0;
      });
  }, [products, search, category, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-4 pb-28 pt-8">
      <div className="relative mb-10 overflow-hidden rounded-3xl bg-linear-to-br from-black via-zinc-900 to-zinc-800 p-8 text-white">
        <div className="relative z-10">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Discover Products
          </h1>
          <p className="mt-2 max-w-xl text-sm text-zinc-300">
            Browse curated items, hand-picked and approved just for you.
          </p>

          <h1 className="right-10 absolute top-1/2 -translate-y-1/2 text-3xl font-bold tracking-tight sm:text-4xl">
            {user && user.role.toUpperCase()}
          </h1>

          <div className="mt-6 max-w-md">
            <input
              type="text"
              placeholder="Search anything..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl bg-white/10 px-4 py-3 text-sm text-white placeholder:text-zinc-400 backdrop-blur focus:outline-none focus:ring-2 focus:ring-white/30"
            />
          </div>
        </div>

        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      </div>

      <div className="sticky top-0 z-20 mb-8 flex flex-col gap-4 rounded-2xl border bg-white/70 p-4 backdrop-blur md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition
                ${
                  category === cat
                    ? "bg-black text-white"
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Sort data */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="rounded-xl border bg-white px-3 py-2 text-sm focus:outline-none"
        >
          <option value="latest">Latest</option>
          <option value="oldest">Oldest</option>
          <option value="priceLow">Price: Low → High</option>
          <option value="priceHigh">Price: High → Low</option>
        </select>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="h-80 animate-pulse rounded-2xl bg-zinc-200"
            />
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <p className="mt-20 text-center text-sm text-zinc-500">
          No products found 🚫
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <div
              key={product._id}
              className="group relative overflow-hidden rounded-2xl border bg-white transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-square overflow-hidden bg-zinc-100">
                <img
                  src={product.coverImage}
                  alt={product.name}
                  className="h-full w-full object-contain transition duration-300 group-hover:scale-110"
                />

                <span className="absolute left-3 top-3 rounded-full bg-black/80 px-3 py-1 text-[10px] font-medium uppercase tracking-wide text-white">
                  {product.category}
                </span>
              </div>

              <div className="p-4">
                <h3 className="truncate text-sm font-semibold">
                  {product.name}
                </h3>

                <p className="mt-1 line-clamp-2 text-xs text-zinc-500">
                  {product.description}
                </p>

                <div className="mt-4 flex items-center justify-between">
                  <span className="text-lg font-bold">₹{product.price}</span>

                  <button className="rounded-full bg-black px-4 py-1.5 text-xs font-medium text-white transition hover:bg-zinc-800">
                    View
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

export default Home;
