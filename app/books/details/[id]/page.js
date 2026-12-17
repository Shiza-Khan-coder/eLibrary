"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  User,
  Hash,
  Tag,
  Calendar,
  Library,
  Loader2,
  Pencil,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";

export default function BookDetailsPage() {
  const { id } = useParams();
  const router = useRouter();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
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

        setBook(data);
      } catch (err) {
        console.error(err);
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F5F3EE]">
        <div className="flex items-center gap-3 rounded-full border border-[#304A28]/10 bg-white px-5 py-3 text-sm text-[#496335] shadow-sm">
          <Loader2 size={18} className="animate-spin" />
          Loading book...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#F5F3EE] px-5 py-10">
        <div className="mx-auto max-w-3xl rounded-[28px] border border-[#304A28]/10 bg-white p-8 shadow-[0_20px_50px_rgba(23,34,29,0.08)]">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E8EBD9] text-[#304A28]">
            <BookOpen size={22} />
          </div>

          <h2 className="mt-5 font-serif text-3xl text-[#17221D]">
            Unable to open this book
          </h2>

          <p className="mt-2 text-sm leading-6 text-[#687067]">
            {error}
          </p>

          <button
            type="button"
            onClick={() => router.push("/books")}
            className="mt-6 flex items-center gap-2 rounded-full bg-[#304A28] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#17221D]"
          >
            <ArrowLeft size={16} />
            Back to Books
          </button>
        </div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F5F3EE]">
        <p className="text-sm text-[#687067]">Book not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F3EE] px-4 pb-12 pt-5 text-[#17221D] sm:px-8 sm:pt-8">
      <div className="mx-auto max-w-6xl">

        {/* BACK */}
        <motion.button
          type="button"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => router.push("/books")}
          className="group mb-6 flex items-center gap-2 rounded-full border border-[#304A28]/10 bg-white/75 px-4 py-2.5 text-sm font-medium text-[#304A28] shadow-sm backdrop-blur-sm transition hover:-translate-x-0.5 hover:bg-white"
        >
          <ArrowLeft
            size={16}
            className="transition-transform duration-300 group-hover:-translate-x-0.5"
          />
          Back to Books
        </motion.button>

        {/* HERO */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="relative overflow-hidden rounded-[34px] bg-[#304A28] text-[#F5F3EE] shadow-[0_25px_70px_rgba(23,34,29,0.14)]"
        >
          <motion.div
            animate={{
              x: [0, 25, 0],
              y: [0, 15, 0],
              scale: [1, 1.08, 1],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute -right-28 -top-28 h-[340px] w-[340px] rounded-full bg-[#718B50]/35 blur-3xl"
          />

          <motion.div
            animate={{
              x: [0, -20, 0],
              y: [0, -15, 0],
            }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute -bottom-32 left-[30%] h-[280px] w-[440px] rounded-full bg-[#607A45]/30 blur-3xl"
          />

{/* Floating decorative pages */}
<div className="pointer-events-none absolute inset-0 overflow-hidden">
  {["10%", "25%", "42%", "61%", "78%", "91%"].map((left, index) => (
    <motion.span
      key={left}
      style={{ left }}
      animate={{
        y: [0, -90 - index * 16],
        x: [0, 10, -8, 5],
        rotate: [-12, 18, -8, 16],
        opacity: [0, 0.5, 0.35, 0],
      }}
      transition={{
        duration: 3.5+ index,
        delay: index * 1.1,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="absolute bottom-12 h-5 w-4 rounded-[2px] rounded-tr-lg bg-[#B8C5A5]"
    />
  ))}
</div>



          <div className="relative z-10 grid gap-10 px-6 py-8 sm:px-10 sm:py-10 lg:grid-cols-[300px_1fr] lg:px-12 lg:py-12">

            {/* COVER */}
            <motion.div
              initial={{ opacity: 0, y: 20, rotate: 2 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mx-auto w-full max-w-[270px] lg:mx-0"
            >
              <div className="relative aspect-[2/3] overflow-hidden rounded-[8px] bg-[#496335] shadow-[22px_28px_45px_-15px_rgba(0,0,0,0.55)]">
                <img
                  src={book.coverImage || "/green-book.jpg"}
                  alt={book.title || "Book cover"}
                  onError={(e) => {
                    if (
                      !e.currentTarget.src.endsWith("/green-book.jpg")
                    ) {
                      e.currentTarget.src = "/green-book.jpg";
                    }
                  }}
                  className="h-full w-full object-cover"
                />

                <div className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-black/40 via-black/10 to-transparent" />

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/55 to-transparent" />

                <div className="absolute bottom-5 left-5 right-5">
                  <p className="line-clamp-2 font-serif text-2xl leading-tight text-white">
                    {book.title || "Untitled Book"}
                  </p>

                  <p className="mt-1 truncate text-sm text-white/70">
                    {book.author || "Unknown author"}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* HERO CONTENT */}
            <div className="flex flex-col justify-center">

              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#DDE5CF] backdrop-blur-md">
                  <Library size={13} />
                  Book Details
                </span>

               <div className="flex flex-wrap items-center gap-2"><div className="flex flex-wrap items-center gap-2">
  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#DDE5CF] backdrop-blur-md">
    <Library size={13} />
    Book Details
  </span>
</div>
</div>
              </div>

              <h1 className="mt-6 max-w-3xl font-serif text-[48px] leading-[0.94] tracking-[-0.055em] sm:text-[64px]">
                {book.title || "Untitled Book"}
              </h1>

              <p className="mt-4 text-lg italic text-[#DDE5CF]">
                {book.author || "Unknown author"}
              </p>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-[#E8EBD9]/75 sm:text-[15px]">
                {book.description ||
                  "A story waiting to be explored, added to your collection and read at your own pace."}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">

                {/* READ BUTTON */}
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => router.push(`/books/read/${book._id}`)}
                  className="group flex items-center gap-3 rounded-full bg-[#F5F3EE] px-6 py-3.5 text-sm font-semibold text-[#17221D] shadow-[0_15px_35px_rgba(0,0,0,0.16)] transition hover:bg-[#E8EBD9]"
                >
                  <BookOpen size={18} />
                  Read Online
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </motion.button>

                {/* EDIT */}
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() =>
                    router.push(`/books/edit/${book._id}`)
                  }
                  className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3.5 text-sm font-medium text-[#F5F3EE] backdrop-blur-md transition hover:bg-white/15"
                >
                  <Pencil size={16} />
                  Edit Book
                </motion.button>
              </div>

              <div className="mt-9 grid max-w-2xl grid-cols-2 gap-3">

                <HeroStat
                  label="Category"
                  value={book.category || "General"}
                />

                <HeroStat
                  label="Year"
                  value={book.publishedYear || "—"}
                />
              </div>
            </div>
          </div>

          {/* WAVE */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 overflow-hidden opacity-60"
          >
            <motion.svg
              viewBox="0 0 2880 100"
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
                d="M0 55 C180 5 540 105 720 55 C900 5 1260 105 1440 55 C1620 5 1980 105 2160 55 C2340 5 2700 105 2880 55 V100 H0 Z"
              />
            </motion.svg>
          </div>
        </motion.section>

        {/* DETAILS */}
        <section className="mt-8 grid gap-7 lg:grid-cols-[1.35fr_0.65fr]">

          {/* BASIC INFO */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="rounded-[28px] border border-[#304A28]/10 bg-white p-6 shadow-[0_10px_35px_rgba(23,34,29,0.055)] sm:p-7"
          >
            <div className="flex items-end justify-between gap-4 border-b border-[#304A28]/10 pb-5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#607A45]">
                  Catalogue information
                </p>

                <h2 className="mt-1 font-serif text-3xl tracking-[-0.035em] text-[#17221D]">
                  About this book
                </h2>
              </div>

              <Sparkles
                size={20}
                className="shrink-0 text-[#718B50]"
              />
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <InfoCard
                icon={<User size={18} />}
                title="Author"
                value={book.author || "Not provided"}
              />

              <InfoCard
                icon={<Tag size={18} />}
                title="Category"
                value={book.category || "Not provided"}
              />

              <InfoCard
                icon={<Hash size={18} />}
                title="ISBN"
                value={book.isbn || "Not provided"}
              />

              <InfoCard
                icon={<Calendar size={18} />}
                title="Publication Year"
                value={book.publishedYear || "Not provided"}
              />
            </div>

            <div className="mt-3 rounded-[20px] bg-[#F5F3EE] p-5">
              <div className="flex items-center gap-2 text-[#607A45]">
                <BookOpen size={17} />
                <span className="text-xs font-semibold uppercase tracking-[0.12em]">
                  Description
                </span>
              </div>

              <p className="mt-3 text-sm leading-7 text-[#687067]">
                {book.description || "No description available."}
              </p>
            </div>
          </motion.div>

         {/* READING PANEL */}
<motion.aside
  initial={{ opacity: 0, y: 18 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.55, delay: 0.18 }}
  className="rounded-[28px] bg-[#E8EBD9] p-6 shadow-[0_10px_35px_rgba(23,34,29,0.04)] sm:p-7"
>
  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#607A45]">
    Online reading
  </p>

  <h2 className="mt-1 font-serif text-3xl tracking-[-0.035em] text-[#17221D]">
    Ready to read?
  </h2>

  <p className="mt-3 text-sm leading-6 text-[#687067]">
    Open this book and continue reading directly from your digital library.
  </p>

  <div className="mt-6 rounded-[22px] bg-white/75 p-5">
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#304A28] text-[#F5F3EE]">
        <BookOpen size={19} />
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#607A45]">
          Digital edition
        </p>

        <p className="mt-1 text-sm text-[#304A28]">
          Available for online reading
        </p>
      </div>
    </div>
  </div>

  <button
    type="button"
    onClick={() => router.push(`/books/read/${book._id}`)}
    className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#304A28] px-5 py-3.5 text-sm font-medium text-white transition hover:bg-[#17221D]"
  >
    <BookOpen size={16} />
    Read Online
    <ArrowUpRight size={15} />
  </button>

  <button
    type="button"
    onClick={() => router.push("/books")}
    className="mt-2 flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-[#496335] transition hover:bg-white/60"
  >
    <ArrowLeft size={16} />
    Return to Catalogue
  </button>
</motion.aside>
        </section>
      </div>
    </div>
  );
}

function HeroStat({ label, value }) {
  return (
    <div className="rounded-[18px] border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-md">
      <p className="truncate text-[9px] uppercase tracking-[0.14em] text-[#DDE5CF]/65">
        {label}
      </p>

      <p className="mt-1 truncate font-serif text-xl text-[#F5F3EE]">
        {value}
      </p>
    </div>
  );
}

function InfoCard({ icon, title, value }) {
  return (
    <div className="rounded-[20px] border border-[#304A28]/10 bg-[#FAFBF8] p-5 transition hover:-translate-y-0.5 hover:shadow-sm">
      <div className="flex items-center gap-2.5 text-[#607A45]">
        {icon}

        <span className="text-[10px] font-semibold uppercase tracking-[0.13em]">
          {title}
        </span>
      </div>

      <p className="mt-3 break-words font-serif text-xl leading-tight text-[#17221D]">
        {value}
      </p>
    </div>
  );
}