"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FiStar, FiShoppingCart, FiEye } from "react-icons/fi";
import { useStore } from "@/context/StoreContext";
import toast from "react-hot-toast";

export default function BookCard({ book, index = 0 }) {
  const { addToCart, setQuickViewProduct } = useStore();
  const [imgLoaded, setImgLoaded] = useState(false);
  const [ripples, setRipples] = useState([]);

  function handleAddToCart(e) {
    e.preventDefault();
    e.stopPropagation();

    // --- Ripple effect calculation ---
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    const id = Date.now();

    setRipples((prev) => [...prev, { id, x, y, size }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 600);

    addToCart(book, 1);
    toast.success(`"${book.title}" added to cart`);
  }

  function handleQuickView(e) {
    e.preventDefault();
    e.stopPropagation();
    setQuickViewProduct(book);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group [perspective:1500px] h-[430px]"
    >
      <div className="relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
        {/* ---------------- FRONT FACE ---------------- */}
        <div className="absolute inset-0 [backface-visibility:hidden] bg-white rounded-xl overflow-hidden shadow-sm group-hover:shadow-xl transition-shadow duration-300 flex flex-col">
          <div
            onClick={handleQuickView}
            className="relative h-64 overflow-hidden bg-ink/5 cursor-pointer"
          >
            {/* Shimmer skeleton, shown until image loads */}
            {!imgLoaded && (
              <div className="absolute inset-0 bg-gradient-to-r from-ink/5 via-ink/10 to-ink/5 bg-[length:200%_100%] animate-shimmer" />
            )}
            <img
             src={book.image}
            alt={book.title}
            onLoad={() => setImgLoaded(true)}
            onError={(e) => {
            setImgLoaded(true); // only needed in BookCard.js, skip this line in QuickViewModal.js
            e.target.src = "https://placehold.co/600x900/101820/F7F3E9?text=" + encodeURIComponent(book.title);
            }}
            className={`w-full h-full object-cover transition-opacity duration-500 ${
            imgLoaded ? "opacity-100" : "opacity-0"
            }`}
            />
            <span className="absolute top-3 left-3 bg-forest text-paper text-[11px] font-semibold px-3 py-1 rounded-full uppercase tracking-wide">
              {book.category}
            </span>
          </div>

          <div className="p-5 flex flex-col flex-1">
            <h3
              onClick={handleQuickView}
              className="font-display text-lg font-semibold leading-snug line-clamp-2 hover:text-gold transition-colors cursor-pointer"
            >
              {book.title}
            </h3>
            <p className="text-sm text-ink/60 mt-1">by {book.author}</p>

            <div className="flex items-center gap-1 mt-2 text-gold text-sm">
              {Array.from({ length: 5 }).map((_, i) => (
                <FiStar
                  key={i}
                  className={i < Math.round(book.rating || 0) ? "fill-gold" : "opacity-30"}
                />
              ))}
              <span className="text-ink/50 text-xs ml-1">
                {book.rating ? book.rating.toFixed(1) : "New"}
              </span>
            </div>

            <div className="flex items-center justify-between mt-auto pt-4 border-t border-ink/10">
              <span className="font-display text-xl font-semibold text-binding">
                ${book.price.toFixed(2)}
              </span>
              <span className="text-xs text-ink/40 flex items-center gap-1">
                <FiEye /> Hover for details
              </span>
            </div>
          </div>
        </div>

        {/* ---------------- BACK FACE ---------------- */}
        <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] bg-ink text-paper rounded-xl overflow-hidden shadow-xl flex flex-col p-6">
          <span className="bg-forest text-paper text-[11px] font-semibold px-3 py-1 rounded-full uppercase tracking-wide w-fit">
            {book.category}
          </span>

          <h3 className="font-display text-xl font-semibold mt-4 leading-snug">
            {book.title}
          </h3>
          <p className="text-sm text-paper/60 mt-1">by {book.author}</p>

          <p className="text-sm text-paper/70 mt-4 leading-relaxed line-clamp-5 flex-1">
            {book.description}
          </p>

          <p className="text-xs text-gold mt-3">
            {book.stock > 0 ? `${book.stock} in stock` : "Out of stock"}
          </p>

          <div className="flex items-center justify-between mt-4 pt-4 border-t border-paper/15">
            <span className="font-display text-xl font-semibold text-gold">
              ${book.price.toFixed(2)}
            </span>

            <div className="flex gap-2">
              {/* Quick View trigger */}
              <button
                onClick={handleQuickView}
                className="flex items-center gap-1 border border-paper/30 text-paper text-sm px-3 py-2 rounded-full hover:border-gold hover:text-gold transition-colors"
              >
                <FiEye /> View
              </button>

              {/* Add to cart button with ripple effect */}
              <button
                onClick={handleAddToCart}
                disabled={book.stock === 0}
                className="relative overflow-hidden flex items-center gap-1 bg-gold text-ink text-sm font-medium px-3 py-2 rounded-full hover:bg-yellow-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FiShoppingCart /> Add
                <AnimatePresence>
                  {ripples.map((ripple) => (
                    <motion.span
                      key={ripple.id}
                      initial={{ opacity: 0.5, scale: 0 }}
                      animate={{ opacity: 0, scale: 1 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      style={{
                        position: "absolute",
                        left: ripple.x,
                        top: ripple.y,
                        width: ripple.size,
                        height: ripple.size,
                        borderRadius: "50%",
                        background: "rgba(16,24,32,0.4)",
                        pointerEvents: "none",
                      }}
                    />
                  ))}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}