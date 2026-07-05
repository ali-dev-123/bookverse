"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight, FiTruck, FiRefreshCw, FiShield } from "react-icons/fi";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BookCard from "@/components/BookCard";
import { useStore } from "@/context/StoreContext";

export default function Home() {
  const { products } = useStore();
  const featured = products.slice(0, 4);

  return (
    <>
      <Header />

      {/* HERO */}
      <section className="relative bg-ink text-paper overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-24 md:py-32 grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-gold uppercase tracking-[0.2em] text-xs font-semibold mb-4"
            >
              Chapter One
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-5xl md:text-6xl font-semibold leading-[1.1]"
            >
              Every great story <br />
              starts on a <span className="italic text-gold">shelf.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-paper/70 mt-6 max-w-md leading-relaxed"
            >
              BookVerse is a curated shelf of fiction, poetry, and ideas —
              handpicked for readers who still love the feel of turning
              a page.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex gap-4"
            >
              <Link
                href="/shop"
                className="flex items-center gap-2 bg-gold text-ink font-semibold px-6 py-3 rounded-full hover:bg-yellow-500 transition-colors"
              >
                Browse the Shelf <FiArrowRight />
              </Link>
              <Link
                href="/cart"
                className="flex items-center gap-2 border border-paper/30 px-6 py-3 rounded-full hover:border-gold hover:text-gold transition-colors"
              >
                View Cart
              </Link>
            </motion.div>
          </div>

          {/* Hero visual: stacked book covers */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative h-80 md:h-96 flex items-center justify-center"
          >
            {products.slice(0, 3).map((book, i) => (
              <motion.img
                key={book.id}
                src={book.image}
                alt={book.title}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 + i * 0.15, duration: 0.6 }}
                whileHover={{ y: -10, zIndex: 10 }}
                style={{
                  transform: `rotate(${(i - 1) * 8}deg) translateX(${(i - 1) * 60}px)`,
                }}
                className="absolute w-44 h-64 object-cover rounded-lg shadow-2xl border-4 border-paper/10"
              />
            ))}
          </motion.div>
        </div>

        {/* subtle decorative gradient */}
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />
      </section>

      {/* TRUST STRIP */}
      <section className="bg-paper border-b border-ink/10">
        <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { icon: <FiTruck />, title: "Free Shipping", desc: "On orders over $35" },
            { icon: <FiRefreshCw />, title: "Easy Returns", desc: "30-day return window" },
            { icon: <FiShield />, title: "Secure Checkout", desc: "Encrypted & protected" },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-3"
            >
              <span className="text-gold text-2xl">{item.icon}</span>
              <div>
                <p className="font-semibold text-sm">{item.title}</p>
                <p className="text-xs text-ink/50">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURED BOOKS */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-gold uppercase tracking-[0.2em] text-xs font-semibold mb-2">
              Handpicked
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold">
              Featured on the Shelf
            </h2>
          </div>
          <Link
            href="/shop"
            className="hidden sm:flex items-center gap-2 text-sm font-medium hover:text-gold transition-colors"
          >
            View all <FiArrowRight />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((book, i) => (
            <BookCard key={book.id} book={book} index={i} />
          ))}
        </div>
      </section>

      {/* NEWSLETTER / CTA BAND */}
      <section className="bg-forest text-paper">
        <div className="max-w-5xl mx-auto px-6 py-16 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
            Have a book worth shelving?
          </h2>
          <p className="text-paper/80 max-w-xl mx-auto mb-8">
            List it on BookVerse in seconds — add the details and it's
            live on the shelf and in your cart instantly.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-gold text-ink font-semibold px-6 py-3 rounded-full hover:bg-yellow-500 transition-colors"
          >
            Go to Shop <FiArrowRight />
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}