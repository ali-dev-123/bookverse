"use client";

import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiBookOpen } from "react-icons/fi";
import { useStore } from "@/context/StoreContext";

const categories = ["Fiction", "Non-Fiction", "Poetry", "Technology", "Travel", "Children", "Biography"];

const ProductSchema = Yup.object().shape({
  title: Yup.string()
    .min(3, "Title must be at least 3 characters")
    .max(100, "Title cannot exceed 100 characters")
    .required("Title is required"),

  author: Yup.string()
    .min(3, "Author name must be at least 3 characters")
    .max(60, "Author name cannot exceed 60 characters")
    .matches(/^[a-zA-Z\s.'-]+$/, "Author name can only contain letters")
    .required("Author name is required"),

  price: Yup.number()
    .typeError("Price must be a number")
    .min(0.5, "Price must be at least $0.50")
    .max(1000, "Price cannot exceed $1000")
    .required("Price is required"),

  stock: Yup.number()
    .typeError("Stock must be a number")
    .integer("Stock must be a whole number")
    .min(1, "Stock must be at least 1")
    .max(500, "Stock cannot exceed 500")
    .required("Stock quantity is required"),

  category: Yup.string()
    .oneOf(categories, "Please select a valid category")
    .required("Category is required"),

  image: Yup.string()
    .url("Please enter a valid image URL")
    .required("Image URL is required"),

  description: Yup.string()
    .min(20, "Description must be at least 20 characters")
    .max(500, "Description cannot exceed 500 characters")
    .required("Description is required"),
});

export default function AddProductModal() {
  const { isModalOpen, setIsModalOpen, addProduct } = useStore();

  const initialValues = {
    title: "",
    author: "",
    price: "",
    stock: "",
    category: "",
    image: "",
    description: "",
  };

  function handleSubmit(values, { resetForm, setSubmitting }) {
    setTimeout(() => {
      addProduct(values);
      resetForm();
      setSubmitting(false);
      setIsModalOpen(false);
    }, 600); // slight delay to show the submitting animation
  }

  return (
    <AnimatePresence>
      {isModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsModalOpen(false)}
          className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ rotateY: 90, opacity: 0, scale: 0.9 }}
            animate={{ rotateY: 0, opacity: 1, scale: 1 }}
            exit={{ rotateY: 90, opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformPerspective: 1200, transformStyle: "preserve-3d" }}
            className="bg-paper text-ink w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            {/* Header of modal */}
            <div className="flex items-center justify-between px-6 py-5 bg-ink text-paper">
              <div className="flex items-center gap-2">
                <FiBookOpen className="text-gold text-xl" />
                <h2 className="font-display text-xl">Add a New Book</h2>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-paper/70 hover:text-gold transition-colors text-xl"
              >
                <FiX />
              </button>
            </div>

            {/* Scrollable form body */}
            <div className="overflow-y-auto px-6 py-6">
              <Formik
                initialValues={initialValues}
                validationSchema={ProductSchema}
                onSubmit={handleSubmit}
              >
                {({ isSubmitting, values }) => (
                  <Form className="flex flex-col gap-5">
                    {/* Title */}
                    <div>
                      <label className="block text-sm font-semibold mb-1">Book Title</label>
                      <Field
                        name="title"
                        type="text"
                        placeholder="e.g. The Silent Ledger"
                        className="w-full border border-ink/20 rounded-lg px-4 py-2.5 outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 transition-all"
                      />
                      <ErrorMessage name="title" component="p" className="text-binding text-xs mt-1" />
                    </div>

                    {/* Author + Category */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-semibold mb-1">Author</label>
                        <Field
                          name="author"
                          type="text"
                          placeholder="e.g. Marina Voss"
                          className="w-full border border-ink/20 rounded-lg px-4 py-2.5 outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 transition-all"
                        />
                        <ErrorMessage name="author" component="p" className="text-binding text-xs mt-1" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-1">Category</label>
                        <Field
                          as="select"
                          name="category"
                          className="w-full border border-ink/20 rounded-lg px-4 py-2.5 outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 transition-all bg-white"
                        >
                          <option value="">Select category</option>
                          {categories.map((c) => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </Field>
                        <ErrorMessage name="category" component="p" className="text-binding text-xs mt-1" />
                      </div>
                    </div>

                    {/* Price + Stock */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-semibold mb-1">Price ($)</label>
                        <Field
                          name="price"
                          type="number"
                          step="0.01"
                          placeholder="e.g. 19.99"
                          className="w-full border border-ink/20 rounded-lg px-4 py-2.5 outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 transition-all"
                        />
                        <ErrorMessage name="price" component="p" className="text-binding text-xs mt-1" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-1">Stock Quantity</label>
                        <Field
                          name="stock"
                          type="number"
                          placeholder="e.g. 25"
                          className="w-full border border-ink/20 rounded-lg px-4 py-2.5 outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 transition-all"
                        />
                        <ErrorMessage name="stock" component="p" className="text-binding text-xs mt-1" />
                      </div>
                    </div>

                    {/* Image URL */}
                    <div>
                      <label className="block text-sm font-semibold mb-1">Cover Image URL</label>
                      <Field
                        name="image"
                        type="text"
                        placeholder="https://example.com/book-cover.jpg"
                        className="w-full border border-ink/20 rounded-lg px-4 py-2.5 outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 transition-all"
                      />
                      <ErrorMessage name="image" component="p" className="text-binding text-xs mt-1" />
                      {values.image && (
                        <img
                          src={values.image}
                          alt="preview"
                          onError={(e) => (e.target.style.display = "none")}
                          onLoad={(e) => (e.target.style.display = "block")}
                          className="mt-3 h-28 w-20 object-cover rounded-md border border-ink/10"
                        />
                      )}
                    </div>

                    {/* Description */}
                    <div>
                      <label className="block text-sm font-semibold mb-1">Description</label>
                      <Field
                        as="textarea"
                        name="description"
                        rows={4}
                        placeholder="Write a short, compelling description of the book (20-500 characters)..."
                        className="w-full border border-ink/20 rounded-lg px-4 py-2.5 outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 transition-all resize-none"
                      />
                      <div className="flex justify-between mt-1">
                        <ErrorMessage name="description" component="p" className="text-binding text-xs" />
                        <span className="text-xs text-ink/40">{values.description.length}/500</span>
                      </div>
                    </div>

                    {/* Submit */}
                    <motion.button
                      whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                      whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                      type="submit"
                      disabled={isSubmitting}
                      className="mt-2 bg-binding text-paper font-semibold py-3 rounded-full hover:bg-red-800 transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <motion.span
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                            className="h-4 w-4 border-2 border-paper border-t-transparent rounded-full"
                          />
                          Adding to shelf...
                        </>
                      ) : (
                        "Add Book to Shelf"
                      )}
                    </motion.button>
                  </Form>
                )}
              </Formik>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}