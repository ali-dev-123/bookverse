"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiStar, FiMinus, FiPlus, FiShoppingCart, FiArrowLeft, FiCheck } from "react-icons/fi";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BookCard from "@/components/BookCard";
import { useStore } from "@/context/StoreContext";
import toast from "react-hot-toast";

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { products, addToCart } = useStore();
  const [qty, setQty] = useState(1);

  const book = products.find((b) => b.id === id);
  const related = products.filter((b) => b.id !== id && b.category === book?.category).slice(0, 4);

  if (!book) {
    return (
      <>
        <Header />
        <div className="max-w-3xl mx-auto px-6 py-24 text-center">
          <h1 className="font-display text-3xl mb-4">Book not found</h1>
          <p className="text-ink/50 mb-6">
            This title may have been removed from the shelf.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-gold text-ink font-semibold px-6 py-3 rounded-full hover:bg-yellow-500 transition-colors"
          >
            <FiArrowLeft /> Back to Shop
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  function handleAddToCart() {
    addToCart(book, qty);
    toast.success(`${qty} × "${book.title}" added to cart`);
  }

  return (
    <>
      <Header />

      <section className="max-w-7xl mx-auto px-6 py-10">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-sm text-ink/60 hover:text-gold transition-colors mb-8"
        >
          <FiArrowLeft /> Back
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex justify-center"
          >
            <img
              src={book.image}
              alt={book.title}
              className="w-full max-w-sm h-[480px] object-cover rounded-2xl shadow-2xl"
            />
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <span className="bg-forest text-paper text-[11px] font-semibold px-3 py-1 rounded-full uppercase tracking-wide">
              {book.category}
            </span>

            <h1 className="font-display text-4xl font-semibold mt-4 leading-tight">
              {book.title}
            </h1>
            <p className="text-ink/60 mt-2">by {book.author}</p>

            <div className="flex items-center gap-1 mt-3 text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <FiStar
                  key={i}
                  className={i < Math.round(book.rating || 0) ? "fill-gold" : "opacity-30"}
                />
              ))}
              <span className="text-ink/50 text-sm ml-2">
                {book.rating ? `${book.rating.toFixed(1)} rating` : "No ratings yet"}
              </span>
            </div>

            <p className="font-display text-3xl font-semibold text-binding mt-6">
              ${book.price.toFixed(2)}
            </p>

            <p className="text-ink/70 leading-relaxed mt-5">
              {book.description}
            </p>

            <div className="flex items-center gap-2 text-sm text-forest mt-5">
              <FiCheck /> {book.stock > 0 ? `${book.stock} in stock` : "Out of stock"}
            </div>

            {/* Quantity + Add to cart */}
            <div className="flex items-center gap-4 mt-8">
              <div className="flex items-center gap-4 bg-white rounded-full px-3 py-2 border border-ink/15">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="h-8 w-8 flex items-center justify-center rounded-full hover:bg-ink/10 transition-colors"
                >
                  <FiMinus size={14} />
                </button>
                <span className="w-5 text-center font-medium">{qty}</span>
                <button
                  onClick={() => setQty((q) => Math.min(book.stock, q + 1))}
                  className="h-8 w-8 flex items-center justify-center rounded-full hover:bg-ink/10 transition-colors"
                >
                  <FiPlus size={14} />
                </button>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                disabled={book.stock === 0}
                className="flex-1 flex items-center justify-center gap-2 bg-binding text-paper font-semibold py-3 rounded-full hover:bg-red-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FiShoppingCart /> Add to Cart
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Related books */}
        {related.length > 0 && (
          <div className="mt-24">
            <h2 className="font-display text-2xl font-semibold mb-8">
              You may also like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((b, i) => (
                <BookCard key={b.id} book={b} index={i} />
              ))}
            </div>
          </div>
        )}
      </section>

      <Footer />
    </>
  );
}