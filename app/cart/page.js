"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FiMinus, FiPlus, FiTrash2, FiArrowRight, FiShoppingBag } from "react-icons/fi";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useStore } from "@/context/StoreContext";
import toast from "react-hot-toast";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useStore();

  const shipping = cartTotal > 35 || cartTotal === 0 ? 0 : 4.99;
  const grandTotal = cartTotal + shipping;

  function handleCheckout() {
    toast.success("Order placed! Happy reading 📚");
  }

  return (
    <>
      <Header />

      <section className="bg-ink text-paper py-14">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-gold uppercase tracking-[0.2em] text-xs font-semibold mb-2">
            Your Selection
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-semibold">
            Your Cart
          </h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12">
        {cart.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center text-center py-24"
          >
            <FiShoppingBag className="text-6xl text-ink/20 mb-4" />
            <h2 className="font-display text-2xl mb-2">Your cart is empty</h2>
            <p className="text-ink/50 mb-6 max-w-sm">
              Looks like you haven't picked a book yet. Go find something
              worth reading.
            </p>
            <Link
              href="/shop"
              className="flex items-center gap-2 bg-gold text-ink font-semibold px-6 py-3 rounded-full hover:bg-yellow-500 transition-colors"
            >
              Browse the Shelf <FiArrowRight />
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Cart items list */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              <AnimatePresence>
                {cart.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 50, transition: { duration: 0.25 } }}
                    transition={{ duration: 0.35 }}
                    className="flex gap-4 bg-white rounded-xl p-4 shadow-sm"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-20 h-28 object-cover rounded-lg flex-shrink-0"
                    />

                    <div className="flex-1 flex flex-col">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-display text-lg font-semibold leading-snug">
                            {item.title}
                          </h3>
                          <p className="text-sm text-ink/50">by {item.author}</p>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-ink/40 hover:text-binding transition-colors"
                        >
                          <FiTrash2 />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-auto pt-3">
                        {/* Quantity control */}
                        <div className="flex items-center gap-3 bg-paper rounded-full px-2 py-1 border border-ink/10">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="h-7 w-7 flex items-center justify-center rounded-full hover:bg-ink/10 transition-colors"
                          >
                            <FiMinus size={12} />
                          </button>
                          <span className="text-sm font-medium w-4 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="h-7 w-7 flex items-center justify-center rounded-full hover:bg-ink/10 transition-colors"
                          >
                            <FiPlus size={12} />
                          </button>
                        </div>

                        <span className="font-display font-semibold text-binding">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Order summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl p-6 shadow-sm h-fit sticky top-24"
            >
              <h2 className="font-display text-xl font-semibold mb-5">
                Order Summary
              </h2>

              <div className="flex justify-between text-sm mb-3 text-ink/70">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm mb-3 text-ink/70">
                <span>Shipping</span>
                <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-forest bg-forest/10 rounded-lg px-3 py-2 mb-3">
                  Add ${(35 - cartTotal).toFixed(2)} more for free shipping!
                </p>
              )}

              <div className="border-t border-ink/10 my-4" />

              <div className="flex justify-between font-display text-lg font-semibold mb-6">
                <span>Total</span>
                <span>${grandTotal.toFixed(2)}</span>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleCheckout}
                className="w-full bg-binding text-paper font-semibold py-3 rounded-full hover:bg-red-800 transition-colors flex items-center justify-center gap-2"
              >
                Checkout <FiArrowRight />
              </motion.button>

              <Link
                href="/shop"
                className="block text-center text-sm text-ink/50 hover:text-gold transition-colors mt-4"
              >
                ← Continue shopping
              </Link>
            </motion.div>
          </div>
        )}
      </section>

      <Footer />
    </>
  );
}