"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  Plus,
  Search,
  Pencil,
  Trash2,
  ArrowUpRight,
  X,
  Library,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function BooksPage() {
  const router = useRouter();

  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteBook, setDeleteBook] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // =========================
  // FETCH BOOKS
  // =========================
  const fetchBooks = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch("/api/books");
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to fetch books");
      }

      setBooks(Array.isArray(data) ? data : data.books || []);
    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // =========================
  // DELETE BOOK
  // =========================
  const handleDelete = async () => {
    if (!deleteBook) return;

    try {
      setDeleting(true);

      const res = await fetch(`/api/books/${deleteBook._id}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to delete book");
      }

      setBooks((prev) =>
        prev.filter((book) => book._id !== deleteBook._id)
      );

      setDeleteBook(null);
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to delete book");
      setDeleteBook(null);
    } finally {
      setDeleting(false);
    }
  };

  // =========================
  // SEARCH
  // =========================
 const categories = [
  "All",
  ...new Set(
    books
      .map((book) => book.category?.trim())
      .filter(Boolean)
  ),
];

const filteredBooks = books.filter((book) => {
  const searchText = search.toLowerCase();

  const matchesSearch =
    book.title?.toLowerCase().includes(searchText) ||
    book.author?.toLowerCase().includes(searchText) ||
    book.category?.toLowerCase().includes(searchText) ||
    book.isbn?.toLowerCase().includes(searchText);

  const matchesCategory =
    category === "All" ||
    book.category?.toLowerCase() === category.toLowerCase();

  return matchesSearch && matchesCategory;
});

  return (
    <div className="min-h-screen bg-[#F5F3EE] px-4 pb-12 pt-4 text-[#17221D] sm:px-8 sm:pt-8">
      <div className="mx-auto max-w-7xl">

        {/* Dashboard */}
        <div className="mb-4 flex items-center">
          <button
            type="button"
            onClick={() => router.push("/")}
            className="group flex items-center gap-2 rounded-full border border-[#304A28]/10 bg-white/70 px-4 py-2.5 text-sm font-medium text-[#304A28] shadow-sm backdrop-blur-sm transition-all hover:-translate-x-0.5 hover:bg-white"
          >
            <ArrowUpRight
              size={15}
              className="rotate-[225deg] transition-transform duration-300 group-hover:-translate-x-0.5"
            />
            Dashboard
          </button>
        </div>

        {/* =========================
            EDITORIAL HEADER
        ========================= */}
        <header className="relative overflow-hidden rounded-[32px] bg-[#304A28] text-[#F5F3EE] shadow-[0_25px_70px_rgba(23,34,29,0.13)]">

          {/* Background glow */}
          <motion.div
            animate={{
              x: [0, 25, 0],
              y: [0, 15, 0],
              scale: [1, 1.06, 1],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute -right-24 -top-32 h-[330px] w-[330px] rounded-full bg-[#718B50]/35 blur-3xl"
          />

          <motion.div
            animate={{
              x: [0, -20, 0],
              y: [0, -12, 0],
            }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute -bottom-28 left-[30%] h-[260px] w-[420px] rounded-full bg-[#607A45]/30 blur-3xl"
          />

          {/* Floating decorative pages */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {["13%", "31%", "73%", "88%"].map((left, index) => (
              <motion.span
                key={left}
                style={{ left }}
                animate={{
                  y: [0, -90 - index * 18],
                  x: [0, 10, -8, 5],
                  rotate: [-12, 18, -8, 16],
                  opacity: [0, 0.5, 0.35, 0],
                }}
                transition={{
                  duration: 3.5 + index,
                  delay: index * 1.1,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute bottom-12 h-5 w-4 rounded-[2px] rounded-tr-lg bg-[#B8C5A5]"
              />
            ))}
          </div>

          <div className="relative z-10 px-6 pb-28 pt-9 sm:px-10 lg:px-12">

            {/* Top row */}
            <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="max-w-2xl"
              >
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.18em] text-[#DDE5CF] backdrop-blur-md">
                  <Library size={13} />
                  Library catalogue
                </div>

                <h1 className="font-serif text-[46px] leading-[0.94] tracking-[-0.055em] sm:text-[64px]">
                  The
                  <br />
                  <span className="italic text-[#DDE5CF]">
                    Catalogue.
                  </span>
                </h1>

                <p className="mt-5 max-w-lg text-sm leading-7 text-[#E8EBD9]/75 sm:text-[15px]">
                  A carefully organized collection of every book in your
                  library — ready to discover, update and read online.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="flex flex-col items-start gap-3 sm:items-end"
              >
                <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs text-[#DDE5CF] backdrop-blur-md">
                  <Sparkles size={13} />
                  {loading ? "Updating collection" : `${books.length} books`}
                </div>

                <div className="flex flex-wrap gap-2 sm:justify-end">

                  {/* Discover Books */}
                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => router.push("/books/discover")}
                    className="group flex items-center gap-2 rounded-full border border-white/20 bg-[#E8EBD9] px-5 py-3.5 text-sm font-semibold text-[#304A28] shadow-[0_12px_30px_rgba(0,0,0,0.10)] transition-colors hover:bg-[#c9e3b4]"
                  >
                    <Sparkles
                      size={17}
                      className="transition-transform duration-300 group-hover:rotate-12"
                    />
                    Discover Books
                  </motion.button>

                  {/* Add Book */}
                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => router.push("/books/add")}
                    className="flex items-center gap-2 rounded-full bg-[#E8EBD9] px-6 py-3.5 text-sm font-semibold text-[#254921] shadow-[0_12px_30px_rgba(0,0,0,0.15)] transition-colors hover:bg-[#c9e3b4]"
                  >
                    <Plus size={18} />
                    Add Book
                  </motion.button>

                </div>
              </motion.div>
            </div>
          </div>

          {/* =========================
              SEARCH FLOATING PANEL
          ========================= */}
          <div className="absolute inset-x-5 bottom-5 z-20 sm:inset-x-10 lg:inset-x-12">
            <motion.div
              whileHover={{
                y: -2,
                boxShadow: "0 20px 45px rgba(23,34,29,0.20)",
              }}
              className="flex min-h-[62px] items-center gap-3 rounded-[20px] border border-white/70 bg-white/95 px-4 shadow-[0_15px_40px_rgba(23,34,29,0.15)] backdrop-blur-xl sm:px-5"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E8EBD9] text-[#526A45]">
                <Search size={18} />
              </div>

              <input
                type="text"
                aria-label="Search books"
                placeholder="Search title, author, category or ISBN..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="min-w-0 flex-1 bg-transparent text-sm text-[#17221D] outline-none placeholder:text-[#8C938A]"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#607A45] transition hover:bg-[#E8EBD9]"
                >
                  <X size={16} />
                </button>
              )}

              <div className="flex shrink-0 items-center border-l border-[#304A28]/10 pl-3 sm:pl-4">
  <div className="relative">
    <select
      value={category}
      onChange={(e) => setCategory(e.target.value)}
      aria-label="Filter books by category"
      className="cursor-pointer appearance-none rounded-full border border-[#304A28]/10 bg-[#F5F3EE]/70 py-2 pl-3 pr-8 text-[11px] font-semibold text-[#526A45] outline-none transition-all hover:border-[#304A28]/20 hover:bg-[#E8EBD9]/70 focus:border-[#526A45]/30 focus:ring-2 focus:ring-[#526A45]/10 sm:min-w-[130px]"
    >
      {categories.map((item) => (
        <option key={item} value={item} className="bg-[#F5F3EE] text-[#304A28]">
          {item === "All" ? "All Categories" : item}
        </option>
      ))}
    </select>

    <ChevronRight
      size={13}
      className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rotate-90 text-[#526A45]"
    />
  </div>
</div>



            </motion.div>
          </div>

          {/* Bottom waves */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-44 overflow-hidden opacity-80"
          >
            <motion.svg
              viewBox="0 0 2880 120"
              preserveAspectRatio="none"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute bottom-0 h-full w-[200%]"
            >
              <path
                fill="#607A45"
                d="M0 60 C180 10 540 110 720 60 C900 10 1260 110 1440 60 C1620 10 1980 110 2160 60 C2340 10 2700 110 2880 60 V120 H0 Z"
              />
            </motion.svg>
          </div>
        </header>

        {/* =========================
            CATALOGUE INFO
        ========================= */}
        {!loading && (
          <div className="mb-7 mt-9 flex flex-col gap-3 border-b border-[#304A28]/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#607A45]">
                Your collection
              </p>

              <h2 className="mt-1 font-serif text-3xl tracking-[-0.035em] text-[#17221D]">
                {search ? "Search results" : "Explore your books"}
              </h2>
            </div>

            <div className="flex items-center gap-2 text-sm text-[#687067]">
              <span>
                Showing{" "}
                <strong className="text-[#304A28]">
                  {filteredBooks.length}
                </strong>
              </span>
              <span className="text-[#A1A79E]">/</span>
              <span>{books.length} books</span>
            </div>
          </div>
        )}

        {/* =========================
            ERROR
        ========================= */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            role="alert"
            className="mb-7 rounded-2xl border border-[#607A45]/25 bg-[#E8EBD9] p-4 text-sm text-[#304A28]"
          >
            {error}
          </motion.div>
        )}

        {/* =========================
            LOADING
        ========================= */}
        {loading ? (
          <div
            role="status"
            className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            <span className="sr-only">Loading books...</span>

            {[0, 1, 2, 3].map((item) => (
              <div
                key={item}
                className="overflow-hidden rounded-[26px] border border-[#304A28]/8 bg-white p-3"
              >
                <div className="h-[330px] animate-pulse rounded-[20px] bg-[#E8EBD9]" />

                <div className="px-2 pb-2 pt-5">
                  <div className="h-3 w-1/4 animate-pulse rounded bg-[#E8EBD9]" />
                  <div className="mt-3 h-6 w-3/4 animate-pulse rounded bg-[#E8EBD9]" />
                  <div className="mt-2 h-4 w-1/2 animate-pulse rounded bg-[#E8EBD9]" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredBooks.length === 0 ? (
          /* =========================
              EMPTY
          ========================= */
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[30px] bg-[#E8EBD9] px-6 py-20 text-center"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/70 text-[#607A45] shadow-sm">
              <BookOpen size={30} strokeWidth={1.3} />
            </div>

            <h2 className="mt-5 font-serif text-3xl tracking-[-0.035em]">
              No books found
            </h2>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#496335]">
              {search
                ? "Nothing in the catalogue matches your search. Try another title, author or category."
                : "Your catalogue is waiting for its first book."}
            </p>

            {!search && (
              <button
                type="button"
                onClick={() => router.push("/books/add")}
                className="mt-7 rounded-full bg-[#304A28] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#17221D]"
              >
                Add First Book
              </button>
            )}
          </motion.div>
        ) : (
          /* =========================
              BOOK GRID
          ========================= */
          <ul className="grid gap-7 pb-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredBooks.map((book, index) => {
              const quantity = Number(book.quantity || 0);

              const availableQuantity = Number(
                book.availableQuantity ?? quantity
              );

              const isAvailable = availableQuantity > 0;

              return (
                <motion.li
                  key={book._id}
                  initial={{ opacity: 0, y: 25 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.55,
                      delay: Math.min(index, 8) * 0.06,
                    },
                  }}
                  whileHover={{ y: -7 }}
                  className="group flex min-w-0 flex-col overflow-hidden rounded-[26px] border border-[#304A28]/10 bg-white shadow-[0_10px_30px_rgba(23,34,29,0.055)] transition-shadow duration-500 hover:shadow-[0_25px_55px_rgba(23,34,29,0.14)]"
                >
                  {/* =========================
                      BOOK COVER
                  ========================= */}
                  <button
                    type="button"
                    onClick={() =>
                      router.push(`/books/details/${book._id}`)
                    }
                    aria-label={`View ${book.title}`}
                    className="relative block h-[335px] w-full overflow-hidden bg-[#E8EBD9] text-left"
                  >
                    <motion.div
                      className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#D5DEC0]/70 blur-2xl"
                      animate={{
                        scale: [1, 1.08, 1],
                      }}
                      transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />

                    <div className="absolute left-4 top-4 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-white/60 bg-white/60 text-[10px] font-semibold text-[#304A28] backdrop-blur-md">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <span
                      className={`absolute right-4 top-4 z-20 rounded-full px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] backdrop-blur-md ${
                        isAvailable
                          ? "bg-[#304A28]/90 text-white"
                          : "border border-[#304A28]/20 bg-[#F5F3EE]/90 text-[#304A28]"
                      }`}
                    >
                      {isAvailable ? "Available" : "Out of Stock"}
                    </span>

                    <div className="absolute inset-x-0 bottom-0 flex justify-center">
                      <motion.div
                        className="relative h-[285px] w-[190px] overflow-hidden rounded-t-[4px] rounded-b-[8px] bg-[#496335] shadow-[18px_22px_35px_-12px_rgba(23,34,29,0.5)]"
                        whileHover={{
                          y: -9,
                          rotate: -2,
                          scale: 1.025,
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 220,
                          damping: 18,
                        }}
                      >
                        <img
                          src={book.coverImage || "/green-book.jpg"}
                          alt={book.title || "Book cover"}
                          onError={(e) => {
                            if (
                              !e.currentTarget.src.endsWith(
                                "/green-book.jpg"
                              )
                            ) {
                              e.currentTarget.src = "/green-book.jpg";
                            }
                          }}
                          className="h-full w-full object-cover"
                        />

                        <span className="pointer-events-none absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-black/40 via-black/10 to-transparent" />

                        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/50 to-transparent" />

                        <div className="absolute inset-x-0 bottom-0 p-5">
                          <p className="line-clamp-2 font-serif text-lg leading-tight text-white">
                            {book.title || "Untitled Book"}
                          </p>

                          <p className="mt-1 truncate text-[11px] text-white/70">
                            {book.author || "Unknown author"}
                          </p>
                        </div>
                      </motion.div>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#607A45]" />
                  </button>

                  {/* =========================
                      DETAILS
                  ========================= */}
                  <div className="flex flex-1 flex-col px-5 pb-5 pt-5">

                    <div className="flex items-center justify-between gap-3">
                      <p className="truncate text-[10px] font-semibold uppercase tracking-[0.15em] text-[#607A45]">
                        {book.category || "General"}
                      </p>

                      <ChevronRight
                        size={14}
                        className="shrink-0 text-[#A0A79D] transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </div>

                    <h2 className="mt-2 line-clamp-2 font-serif text-[21px] leading-[1.05] tracking-[-0.025em] text-[#17221D]">
                      {book.title || "Untitled Book"}
                    </h2>

                    <p className="mt-1.5 truncate text-sm italic text-[#607A45]">
                      {book.author || "Unknown author"}
                    </p>

                    {book.isbn && (
                      <p className="mt-2 truncate text-[10px] uppercase tracking-[0.08em] text-[#9A9F97]">
                        ISBN {book.isbn}
                      </p>
                    )}

                    {/* Stats */}
                    <div className="mt-5 grid grid-cols-2 gap-2 border-t border-[#304A28]/10 pt-4">
                      <div className="rounded-xl bg-[#F5F3EE] px-3 py-2.5">
                        <p className="text-[9px] uppercase tracking-[0.12em] text-[#8A9187]">
                          Total
                        </p>

                        <p className="mt-0.5 font-serif text-xl text-[#304A28]">
                          {quantity}
                        </p>
                      </div>

                      <div className="rounded-xl bg-[#E8EBD9]/70 px-3 py-2.5">
                        <p className="text-[9px] uppercase tracking-[0.12em] text-[#71806A]">
                          Available
                        </p>

                        <p className="mt-0.5 font-serif text-xl text-[#304A28]">
                          {availableQuantity}
                        </p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-4 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          router.push(`/books/details/${book._id}`)
                        }
                        className="flex min-w-0 flex-1 items-center justify-between rounded-full bg-[#17221D] px-4 py-3 text-xs font-medium text-[#F5F3EE] transition-all duration-300 hover:bg-[#304A28]"
                      >
                        <span>View details</span>

                        <ArrowUpRight
                          size={15}
                          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          router.push(`/books/edit/${book._id}`)
                        }
                        title="Edit Book"
                        aria-label={`Edit ${book.title}`}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8EBD9] text-[#304A28] transition hover:bg-[#607A45] hover:text-white"
                      >
                        <Pencil size={15} />
                      </button>

                      <button
                        type="button"
                        onClick={() => setDeleteBook(book)}
                        title="Delete Book"
                        aria-label={`Delete ${book.title}`}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#304A28]/15 text-[#607A45] transition hover:border-[#304A28] hover:bg-[#17221D] hover:text-white"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        )}

        {/* =========================
            DELETE MODAL
        ========================= */}
        <AnimatePresence>
          {deleteBook && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-[#17221D]/45 p-5 backdrop-blur-sm"
              onClick={() => !deleting && setDeleteBook(null)}
            >
              <motion.div
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.97 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md rounded-[28px] border border-white/70 bg-[#F5F3EE] p-6 shadow-[0_30px_80px_rgba(23,34,29,0.25)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E8EBD9] text-[#304A28]">
                    <Trash2 size={21} />
                  </div>

                  <button
                    type="button"
                    onClick={() => !deleting && setDeleteBook(null)}
                    className="flex h-9 w-9 items-center justify-center rounded-full text-[#71806A] transition hover:bg-[#E8EBD9]"
                    aria-label="Close"
                  >
                    <X size={18} />
                  </button>
                </div>

                <h2 className="mt-5 font-serif text-3xl tracking-[-0.035em] text-[#17221D]">
                  Remove this book?
                </h2>

                <p className="mt-2 text-sm leading-6 text-[#687067]">
                  You are about to permanently remove{" "}
                  <strong className="text-[#304A28]">
                    {deleteBook.title}
                  </strong>{" "}
                  from your catalogue.
                </p>

                <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={() => setDeleteBook(null)}
                    disabled={deleting}
                    className="rounded-full px-5 py-3 text-sm font-medium text-[#496335] transition hover:bg-[#E8EBD9] disabled:opacity-50"
                  >
                    Keep book
                  </button>

                  <button
                    type="button"
                    onClick={handleDelete}
                    disabled={deleting}
                    className="rounded-full bg-[#17221D] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#304A28] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {deleting ? "Removing..." : "Remove book"}
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}