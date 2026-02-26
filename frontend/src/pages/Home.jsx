import { useEffect, useState } from "react";
import {
  fetchProducts,
  fetchProductsByCategory,
  searchProducts,
} from "../services/productService";

import ProductCard from "../components/ProductCard";
import SkeletonCard from "../components/SkeletonCard";
import PrimaryButton from "../components/PrimaryButton";

const categories = ["All", "Sports Shoes", "Boots", "Loafers"];

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await fetchProducts();
      setProducts(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCategory = async (category) => {
    try {
      setSelectedCategory(category);
      setSearchQuery("");
      setLoading(true);

      if (category === "All") {
        const data = await fetchProducts();
        setProducts(data);
      } else {
        const data = await fetchProductsByCategory(category);
        setProducts(data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    setSelectedCategory("All");

    try {
      setLoading(true);

      if (value.trim() === "") {
        const data = await fetchProducts();
        setProducts(data);
      } else {
        const data = await searchProducts(value);
        setProducts(data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full px-6 md:px-14 py-10 md:py-14">
      <section className="mb-14 rounded-3xl border border-white/15 bg-gradient-to-br from-slate-900/80 via-slate-900/65 to-slate-950/80 backdrop-blur p-8 md:p-12 shadow-[0_30px_70px_rgba(0,0,0,0.45)]">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-xs tracking-[0.25em] uppercase text-amber-300 mb-4">New Collection</p>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-white">
              Step Into Modern Style
            </h1>
            <p className="text-slate-300 text-lg mt-5 max-w-xl">
              Discover premium footwear designed for comfort, performance, and everyday confidence.
            </p>
            <PrimaryButton className="mt-8">Shop Now</PrimaryButton>
          </div>

          <div className="rounded-2xl overflow-hidden border border-white/10 bg-slate-950/70 p-4">
            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff"
              alt="Hero Shoe"
              className="w-full h-72 md:h-80 object-cover rounded-xl"
            />
          </div>
        </div>
      </section>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white">Latest Shoes</h2>
      </div>

      <input
        type="text"
        placeholder="Search shoes"
        value={searchQuery}
        onChange={handleSearch}
        className="w-full mb-7 px-5 py-4 rounded-2xl border border-white/15 bg-slate-900/70 text-slate-100 outline-none focus:border-amber-300 transition"
      />

      <div className="flex flex-wrap gap-3 mb-10">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => handleCategory(category)}
            className={`px-5 py-2.5 rounded-xl border text-sm font-semibold transition
              ${
                selectedCategory === category
                  ? "bg-amber-400 text-slate-900 border-amber-300"
                  : "border-white/20 text-slate-200 hover:border-amber-300 hover:text-amber-300"
              }`}
          >
            {category}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {Array.from({ length: 8 }).map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
