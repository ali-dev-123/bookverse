"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiSearch, FiFilter } from "react-icons/fi";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BookCard from "@/components/BookCard";
import { useStore } from "@/context/StoreContext";

export default function ShopPage() {
  const { products } = useStore();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.category)));
    return ["All", ...unique];
  }, [products]);

  const filteredBooks = useMemo(() => {
    let result = [...products];

    if (activeCategory !== "All") {
      result = result.filter((b) => b.category === activeCategory);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q)
      );
    }

    if (sortBy === "price-asc") result.sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") result.sort((a, b) => b.price - a.price);
    if (sortBy === "rating") result.sort((a, b) => (b.rating || 0) - (a.rating || 0));

    return result;
  }, [products, activeCategory, search, sortBy]);

  return (
    <>
      <Header />

      {/* Page header banner */}
      <section className="bg-ink text-paper py-16">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-gold uppercase tracking-[0.2em] text-xs font-semibold mb-2">
            The Full Catalogue
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-semibold">
            Browse the Shelf
          </h1>
          <p className="text-paper/60 mt-3 max-w-lg">
            {products.length} books, waiting to be picked up. Search, filter,
            and find your next read.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12">
        {/* Search + Sort bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/40" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title or author..."
              className="w-full bg-white border border-ink/15 rounded-full pl-11 pr-4 py-3 outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 transition-all"
            />
          </div>

          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none bg-white border border-ink/15 rounded-full pl-4 pr-10 py-3 outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 transition-all cursor-pointer"
            >
              <option value="default">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
            <FiFilter className="absolute right-4 top-1/2 -translate-y-1/2 text-ink/40 pointer-events-none" />
          </div>
        </div>

        {/* Category chips */}
        <div className="flex flex-wrap gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-binding text-paper border-binding"
                  : "bg-white text-ink/70 border-ink/15 hover:border-gold hover:text-gold"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results grid */}
        <AnimatePresence mode="wait">
          {filteredBooks.length > 0 ? (
            <motion.div
              key={activeCategory + search + sortBy}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {filteredBooks.map((book, i) => (
                <BookCard key={book.id} book={book} index={i} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="font-display text-2xl mb-2">No books found</p>
              <p className="text-ink/50">
                Try a different search term or category.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <Footer />
    </>
  );
}