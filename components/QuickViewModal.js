"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiStar, FiMinus, FiPlus, FiShoppingCart, FiCheck, FiExternalLink } from "react-icons/fi";
import { useStore } from "@/context/StoreContext";
import toast from "react-hot-toast";

export default function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, addToCart } = useStore();
  const [qty, setQty] = useState(1);

  // Reset quantity every time a new product is opened
  useEffect(() => {
    setQty(1);
  }, [quickViewProduct]);

  const book = quickViewProduct;

  function handleClose() {
    setQuickViewProduct(null);
  }

  function handleAddToCart() {
    addToCart(book, qty);
    toast.success(`${qty} × "${book.title}" added to cart`);
    handleClose();
  }

  return (
    <AnimatePresence>
      {book && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="bg-paper text-ink w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col md:flex-row relative"
          >
            {/* Close button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 z-10 h-9 w-9 flex items-center justify-center rounded-full bg-ink/80 text-paper hover:bg-binding transition-colors"
            >
              <FiX />
            </button>

            {/* LEFT SIDE — Image */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="md:w-2/5 bg-ink flex items-center justify-center p-8"
            >
            <img
            src={book.image}
            alt={book.title}
            onError={(e) => {
            setImgLoaded(true);
            e.target.src = "https://placehold.co/600x900/101820/F7F3E9?text=" + encodeURIComponent(book.title);
            }}
            className="w-full max-w-[220px] h-[320px] object-cover rounded-xl shadow-2xl"
            />
            </motion.div>

            {/* RIGHT SIDE — Details */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15, duration: 0.4 }}
              className="md:w-3/5 p-7 overflow-y-auto flex flex-col"
            >
              <span className="bg-forest text-paper text-[11px] font-semibold px-3 py-1 rounded-full uppercase tracking-wide w-fit">
                {book.category}
              </span>

              <h2 className="font-display text-2xl md:text-3xl font-semibold mt-4 leading-tight">
                {book.title}
              </h2>
              <p className="text-ink/60 mt-1">by {book.author}</p>

              <div className="flex items-center gap-1 mt-3 text-gold text-sm">
                {Array.from({ length: 5 }).map((_, i) => (
                  <FiStar
                    key={i}
                    className={i < Math.round(book.rating || 0) ? "fill-gold" : "opacity-30"}
                  />
                ))}
                <span className="text-ink/50 text-xs ml-1">
                  {book.rating ? `${book.rating.toFixed(1)} rating` : "New arrival"}
                </span>
              </div>

              <p className="font-display text-2xl font-semibold text-binding mt-4">
                ${book.price.toFixed(2)}
              </p>

              <p className="text-sm text-ink/70 leading-relaxed mt-4 line-clamp-5">
                {book.description}
              </p>

              <div className="flex items-center gap-2 text-sm text-forest mt-4">
                <FiCheck /> {book.stock > 0 ? `${book.stock} in stock` : "Out of stock"}
              </div>

              {/* Quantity + Add to cart */}
              <div className="flex items-center gap-3 mt-6">
                <div className="flex items-center gap-3 bg-white rounded-full px-2 py-1.5 border border-ink/15">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="h-7 w-7 flex items-center justify-center rounded-full hover:bg-ink/10 transition-colors"
                  >
                    <FiMinus size={12} />
                  </button>
                  <span className="w-4 text-center text-sm font-medium">{qty}</span>
                  <button
                    onClick={() => setQty((q) => Math.min(book.stock, q + 1))}
                    className="h-7 w-7 flex items-center justify-center rounded-full hover:bg-ink/10 transition-colors"
                  >
                    <FiPlus size={12} />
                  </button>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAddToCart}
                  disabled={book.stock === 0}
                  className="flex-1 flex items-center justify-center gap-2 bg-binding text-paper font-semibold py-2.5 rounded-full hover:bg-red-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FiShoppingCart /> Add to Cart
                </motion.button>
              </div>

              <Link
                href={`/shop/${book.id}`}
                onClick={handleClose}
                className="flex items-center gap-1 text-sm text-ink/50 hover:text-gold transition-colors mt-5"
              >
                <FiExternalLink size={13} /> View full page
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}