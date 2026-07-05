"use client";

import { createContext, useContext, useState } from "react";
import toast from "react-hot-toast";

const StoreContext = createContext();

// Starter catalogue so the shop isn't empty on first load
const initialBooks = [
  {
    id: "b1",
    title: "The Silent Ledger",
    author: "Marina Voss",
    price: 18.99,
    category: "Fiction",
    stock: 12,
    description: "A gripping literary thriller about a forensic accountant who uncovers a decades-old family secret hidden in an old bookkeeping ledger.",
    image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=600&h=900&fit=crop&q=80",
    rating: 4.6,
  },
  {
    id: "b2",
    title: "Atlas of Quiet Places",
    author: "Devon Marsh",
    price: 24.5,
    category: "Travel",
    stock: 7,
    description: "A beautifully illustrated travel journal cataloguing the world's most serene, undiscovered corners — from Faroese cliffs to Himalayan valleys.",
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=600&h=900&fit=crop&q=80",
    rating: 4.8,
  },
  {
    id: "b3",
    title: "The Grammar of Rivers",
    author: "Elena Cho",
    price: 15.0,
    category: "Poetry",
    stock: 20,
    description: "A luminous poetry collection exploring memory, migration, and the language rivers speak as they carve through generations.",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&h=900&fit=crop&q=80",
    rating: 4.4,
  },
  {
    id: "b4",
    title: "Kernel & Compass",
    author: "Ravi Nair",
    price: 32.0,
    category: "Technology",
    stock: 15,
    description: "An engineer's field guide to systems thinking — from operating system kernels to organizational design, told through vivid case studies.",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&h=900&fit=crop&q=80",
    rating: 4.7,
  },
];

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(initialBooks);
  const [cart, setCart] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Adds a brand-new product to the catalogue
  function addProduct(product) {
  const newProduct = {
    ...product,
    id: "b" + Date.now(),
    price: Number(product.price),
    stock: Number(product.stock),
    rating: 0,
  };
  setProducts((prev) => [newProduct, ...prev]);
  toast.success(`"${newProduct.title}" has been added to the shelf!`);
  }

  function addToCart(product, qty = 1) {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prev, { ...product, quantity: qty }];
    });
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((item) => item.id !== id));
    toast("Removed from cart", { icon: "🗑️" });
  }

  function updateQuantity(id, quantity) {
    if (quantity < 1) return;
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  return (
    <StoreContext.Provider
      value={{
        products,
        cart,
        addProduct,
        addToCart,
        removeFromCart,
        updateQuantity,
        cartCount,
        cartTotal,
        isModalOpen,
        setIsModalOpen,
        quickViewProduct,
        setQuickViewProduct,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  return useContext(StoreContext);
}