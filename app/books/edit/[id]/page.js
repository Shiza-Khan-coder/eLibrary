
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  BookOpen,
  Save,
  Loader2,
  FileText,
  User,
  Tag,
  Hash,
  Library,
  Calendar,
} from "lucide-react";

export default function EditBookPage() {
  const { id } = useParams();
  const router = useRouter();

  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    isbn: "",
    quantity: "",
    publishedYear: "",
    description: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    const fetchBook = async () => {
      try {
        const res = await fetch(`/api/books/${id}`);
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to fetch book");
        }

        setForm({
          title: data.title || "",
          author: data.author || "",
          category: data.category || "",
          isbn: data.isbn || "",
          quantity: data.quantity ?? "",
          publishedYear: data.publishedYear ?? "",
          description: data.description || "",
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setError("");

    try {
      const res = await fetch(`/api/books/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to update book");
      }

      alert("Book updated successfully!");

      router.push("/books");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-[#59683f]" />
          <p className="text-gray-500 text-sm">Loading book details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f8f4] px-4 py-8 md:px-8">
      <div className="max-w-5xl mx-auto">

        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => router.push("/books")}
          className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-[#59683f] transition mb-6"
        >
          <ArrowLeft size={18} />
          Back to Books
        </motion.button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-7"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-11 h-11 rounded-xl bg-[#59683f] flex items-center justify-center shadow-sm">
              <BookOpen className="text-white" size={22} />
            </div>

            <div>
              <h1 className="text-3xl font-bold text-[#20251b]">
                Edit Book
              </h1>

              <p className="text-gray-500 text-sm mt-1">
                Update the information of this library book
              </p>
            </div>
          </div>
        </motion.div>

        {/* Error */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {error}
          </motion.div>
        )}

        {/* Main Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
        >
          {/* Card Header */}
          <div className="px-6 py-5 border-b border-gray-100 bg-[#fbfcfa]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#eef1e8] flex items-center justify-center">
                <FileText size={18} className="text-[#59683f]" />
              </div>

              <div>
                <h2 className="font-semibold text-gray-800">
                  Book Information
                </h2>

                <p className="text-xs text-gray-500 mt-0.5">
                  Make changes and save the updated details
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 md:p-8">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Title */}
              <FormField
                icon={<BookOpen size={17} />}
                label="Book Title"
                name="title"
                value={form.title}
                onChange={handleChange}
                required
                placeholder="Enter book title"
              />

              {/* Author */}
              <FormField
                icon={<User size={17} />}
                label="Author"
                name="author"
                value={form.author}
                onChange={handleChange}
                required
                placeholder="Enter author name"
              />

              {/* Category */}
              <FormField
                icon={<Tag size={17} />}
                label="Category"
                name="category"
                value={form.category}
                onChange={handleChange}
                placeholder="e.g. Fiction, Science"
              />

              {/* ISBN */}
              <FormField
                icon={<Hash size={17} />}
                label="ISBN"
                name="isbn"
                value={form.isbn}
                onChange={handleChange}
                placeholder="Enter ISBN number"
              />

              {/* Quantity */}
              <FormField
                icon={<Library size={17} />}
                label="Quantity"
                name="quantity"
                type="number"
                value={form.quantity}
                onChange={handleChange}
                min="0"
                required
                placeholder="Enter quantity"
              />

              {/* Published Year */}
              <FormField
                icon={<Calendar size={17} />}
                label="Published Year"
                name="publishedYear"
                type="number"
                value={form.publishedYear}
                onChange={handleChange}
                placeholder="e.g. 2024"
              />

            </div>

            {/* Description */}
            <div className="mt-6">
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <FileText size={17} className="text-[#59683f]" />
                Description
              </label>

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={5}
                placeholder="Write a short description about the book..."
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition resize-none focus:bg-white focus:border-[#59683f] focus:ring-2 focus:ring-[#59683f]/10"
              />
            </div>

            {/* Buttons */}
            <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">

              <button
                type="button"
                onClick={() => router.push("/books")}
                className="px-5 py-2.5 rounded-xl border border-gray-200 bg-white text-gray-700 font-medium text-sm hover:bg-gray-50 transition"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className="px-6 py-2.5 rounded-xl bg-[#59683f] text-white font-medium text-sm hover:bg-[#485532] transition shadow-sm flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {saving ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    Updating...
                  </>
                ) : (
                  <>
                    <Save size={17} />
                    Update Book
                  </>
                )}
              </button>

            </div>
          </form>
        </motion.div>

      </div>
    </div>
  );
}

/* Reusable Form Field */

function FormField({
  icon,
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder,
  required = false,
  min,
}) {
  return (
    <div>
      <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
        <span className="text-[#59683f]">
          {icon}
        </span>

        {label}

        {required && (
          <span className="text-red-500">*</span>
        )}
      </label>

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        min={min}
        placeholder={placeholder}
        className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition focus:bg-white focus:border-[#59683f] focus:ring-2 focus:ring-[#59683f]/10"
      />
    </div>
  );
}

