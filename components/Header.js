"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiShoppingCart, FiMenu, FiX, FiPlusCircle, FiBookOpen } from "react-icons/fi";
import { useStore } from "@/context/StoreContext";

export default function Header() {
  const { cartCount, setIsModalOpen } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "Cart", href: "/cart" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-ink text-paper shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <FiBookOpen className="text-gold text-2xl group-hover:rotate-[-8deg] transition-transform duration-300" />
          <span className="font-display text-2xl font-semibold tracking-wide">
            Book<span className="text-gold italic">Verse</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8 font-body text-sm uppercase tracking-wider">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-gold transition-colors duration-200 group"
            >
              {link.label}
              <span className="absolute left-0 -bottom-0.5 h-[1.5px] w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsModalOpen(true)}
            className="hidden sm:flex items-center gap-2 bg-gold text-ink font-semibold px-4 py-2 rounded-full text-sm hover:bg-yellow-500 transition-colors duration-200"
          >
            <FiPlusCircle /> Add Product
          </motion.button>

          <Link href="/cart" className="relative">
            <FiShoppingCart className="text-2xl hover:text-gold transition-colors duration-200" />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 15 }}
                  className="absolute -top-2 -right-2 bg-binding text-paper text-[11px] font-bold rounded-full h-5 w-5 flex items-center justify-center"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden bg-ink border-t border-white/10"
          >
            <div className="flex flex-col px-6 py-4 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="hover:text-gold transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <button
                onClick={() => {
                  setIsModalOpen(true);
                  setMenuOpen(false);
                }}
                className="flex items-center gap-2 bg-gold text-ink font-semibold px-4 py-2 rounded-full text-sm w-fit"
              >
                <FiPlusCircle /> Add Product
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}