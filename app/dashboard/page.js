
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BookMarked,
  Library,
  Users,
  Sparkles,
  Search,
  ChevronRight,
  Layers3,
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Dashboard() {
  const router = useRouter();

  const [books, setBooks] = useState([]);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

 useEffect(() => {
  const fetchData = async () => {
    try {
      const [booksRes, membersRes] = await Promise.all([
        fetch("/api/books"),
        fetch("/api/members"),
      ]);

      const booksData = await booksRes.json();
      const membersData = await membersRes.json();

      setBooks(Array.isArray(booksData) ? booksData : []);
      setMembers(Array.isArray(membersData) ? membersData : []);
    } catch (error) {
      console.error("Dashboard data error:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchData();
}, []);

  const totalBooks = books.reduce(
    (total, book) => total + Number(book.quantity || 0),
    0
  );


  const readableBooks = books.filter(
  (book) => book.isReadable || book.bookPdf || book.readUrl
).length;

const categories = new Set(
  books.map((book) => book.category).filter(Boolean)
).size;


  const featuredBook = books[0];

 const stats = [
  {
    label: "Total Books",
    value: totalBooks,
    icon: BookOpen,
    detail: `${books.length} titles`,
  },
  {
    label: "Readers",
    value: members.length,
    icon: Users,
    detail: "Registered readers",
  },
  {
    label: "Readable Books",
    value: readableBooks,
    icon: BookMarked,
    detail: "Available to read online",
  },
  {
    label: "Categories",
    value: categories,
    icon: Library,
    detail: "Across the collection",
  },
];

  return (
    <main className="min-h-screen overflow-hidden bg-[#F5F3EE] text-[#17221D]">
      {/* TOP NAV */}
      <header className="px-5 pt-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto flex max-w-7xl items-center justify-between"
        >
          <button
            onClick={() => router.push("/dashboard")}
            className="group flex items-center gap-3"
          >
            <motion.div
              whileHover={{ rotate: -6, scale: 1.04 }}
              className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#17221D] text-[#D9E2C7] shadow-sm"
            >
              <BookOpen size={19} strokeWidth={1.8} />
            </motion.div>

            <div className="text-left">
              <p className="text-[17px] font-semibold tracking-[-0.03em]">
                eLibrary
              </p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#7B8178]">
                Digital Library
              </p>
            </div>
          </button>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-full border border-[#D8D8D0] bg-white/70 px-3 py-2 text-xs text-[#687067] shadow-sm sm:flex">
              <motion.span
                animate={{ opacity: [0.45, 1, 0.45], scale: [0.9, 1.15, 0.9] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="h-2 w-2 rounded-full bg-[#8CA65D]"
              />
              System online
            </div>

          
          </div>
        </motion.div>
      </header>

      {/* HERO */}
      <section className="px-5 pb-8 pt-5 sm:px-8 lg:px-10 lg:pt-7">
        <div className="relative mx-auto min-h-[500px] max-w-7xl overflow-hidden rounded-[32px] bg-[#E8EBD9] shadow-[0_25px_80px_rgba(23,34,29,0.08)]">

          {/* MOVING BACKGROUND BLOBS */}
          <motion.div
            animate={{
              x: [0, 25, 0],
              y: [0, 18, 0],
              scale: [1, 1.06, 1],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute -right-24 -top-28 h-[360px] w-[360px] rounded-full bg-[#D5DEC0]/70 blur-3xl"
          />

          <motion.div
            animate={{
              x: [0, -25, 0],
              y: [0, -15, 0],
            }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute -bottom-32 left-[35%] h-[300px] w-[400px] rounded-full bg-white/60 blur-3xl"
          />

        
         {/* FLOWING WAVES */}
{/* FLOATING BOOK PAGES */}
<div
  aria-hidden="true"
  className="pointer-events-none absolute inset-0 z-0 motion-reduce:hidden"
>
  {["8%", "30%", "52%", "74%", "92%"].map((left, index) => (
    <motion.span
      key={left}
      style={{ left }}
      initial={{ opacity: 0 }}
      animate={{
        y: [0, -180 - index * 25],
        x: [0, 18, -12, 10],
        rotate: [-15, 20, -10, 25],
        opacity: [0, 0.8, 0.6, 0],
      }}
      transition={{
        duration: 7 + index,
        delay: index * 1.3,
        repeat: Infinity,
        ease: "easeInOut",
      }}
     className="absolute bottom-10 block h-5 w-4 rounded-[2px] rounded-tr-lg bg-[#B8C5A5] shadow-sm"
    >
      <span className="absolute left-1 right-1 top-2 h-px bg-[#607A45]" />
      <span className="absolute left-1 right-1 top-3 h-px bg-[#607A45]" />
    </motion.span>
  ))}
</div>

{/* MOVING FILLED WAVES */}
<div
  aria-hidden="true"
  className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-40 overflow-hidden sm:h-48"
>
  {[
    {
      color: "#496335",
      speed: 18,
      height: "h-full",
      from: "0%",
      to: "-50%",
    },
    {
      color: "#607A45",
      speed: 13,
      height: "h-3/4",
      from: "-50%",
      to: "0%",
    },
    {
      color: "#718B50",
      speed: 9,
      height: "h-1/2",
      from: "0%",
      to: "-50%",
    },
  ].map((wave) => (
    <motion.svg
      key={wave.color}
      viewBox="0 0 2880 120"
      preserveAspectRatio="none"
      initial={{ x: wave.from }}
      animate={{ x: wave.to }}
      transition={{
        duration: wave.speed,
        repeat: Infinity,
        ease: "linear",
      }}
      className={`absolute bottom-0 left-0 w-[200%] opacity-70 ${wave.height}`}
    >
      <path
        fill={wave.color}
        d="M0 60 C180 10 540 110 720 60 C900 10 1260 110 1440 60 C1620 10 1980 110 2160 60 C2340 10 2700 110 2880 60 V120 H0 Z"
      />
    </motion.svg>
  ))}
</div>

          {/* HERO CONTENT */}
          <div className="relative z-10 grid min-h-[500px] lg:grid-cols-[1fr_1.1fr]">

            {/* LEFT */}
            <div className="flex flex-col justify-center px-7 py-14 sm:px-12 lg:px-14 lg:py-16">
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75 }}
                className="max-w-[470px]"
              >
                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#C8D0B9] bg-white/45 px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.18em] text-[#65705F] backdrop-blur-sm"
                >
                  <Sparkles size={12} />
                  Your personal library
                </motion.div>

                <h1 className="font-serif text-[44px] leading-[0.98] tracking-[-0.055em] text-[#17221D] sm:text-[56px] lg:text-[62px]">
                  Your library,
                  <br />
                  <span className="italic text-[#526246]">
                    beautifully organized.
                  </span>
                </h1>

                <p className="mt-6 max-w-[400px] text-[15px] leading-7 text-[#687067]">
                  Discover, read and enjoy your favorite books — all in one
                  beautifully organized place.
                </p>

                {/* SEARCH */}
                <motion.div
                  whileHover={{
                    y: -2,
                    boxShadow: "0 15px 35px rgba(23,34,29,0.10)",
                  }}
                  className="mt-8 flex h-14 max-w-[430px] items-center rounded-full border border-[#D3D7CA] bg-white/80 p-1.5 pl-5 shadow-[0_10px_30px_rgba(23,34,29,0.07)] backdrop-blur-md"
                >
                  <Search
                    size={19}
                    strokeWidth={1.7}
                    className="shrink-0 text-[#71806A]"
                  />

                  <input
                    type="text"
                    placeholder="Search your books..."
                    className="min-w-0 flex-1 bg-transparent px-3 text-sm text-[#17221D] outline-none placeholder:text-[#9A9F97]"
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        router.push("/books");
                      }
                    }}
                  />

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => router.push("/books")}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#526A45] text-white transition hover:bg-[#405637]"
                  >
                    <ArrowRight size={19} />
                  </motion.button>
                </motion.div>
              </motion.div>
            </div>

            {/* RIGHT FLOATING AREA */}
            <div className="relative hidden lg:block">

              {/* SOFT BOOK GLOW */}
              <motion.div
                animate={{
                  scale: [1, 1.08, 1],
                  opacity: [0.22, 0.38, 0.22],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute left-[38%] top-[48%] h-[260px] w-[200px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#879B62]/30 blur-3xl"
              />

              {/* FLOATING MINI LABEL */}
              <motion.div
                animate={{
                  y: [0, -7, 0],
                  rotate: [0, 1.5, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute left-[12%] top-[20%] z-30 rounded-2xl border border-white/60 bg-white/55 px-4 py-3 shadow-[0_15px_35px_rgba(23,34,29,0.08)] backdrop-blur-xl"
              >
                <div className="flex items-center gap-2">
                  <Layers3 size={15} className="text-[#667D50]" />
                  <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#6C7567]">
                    Curated collection
                  </span>
                </div>
              </motion.div>

              {/* CENTER BOOK */}
              <motion.div
                initial={{ opacity: 0, scale: 0.88, y: 25 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: [0, -10, 0],
                  rotate: [0, 0.7, 0],
                }}
                transition={{
                  opacity: { duration: 0.7 },
                  scale: { duration: 0.7 },
                  y: {
                    duration: 5.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                  rotate: {
                    duration: 5.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
                className="absolute left-[38%] top-[48%] z-20 w-[210px] -translate-x-1/2 -translate-y-1/2"
              >
                <div className="absolute -inset-5 rounded-[35px] bg-white/20 blur-2xl" />

                <div className="relative overflow-hidden rounded-[20px] border border-white/70 bg-white/45 p-3 shadow-[0_30px_65px_rgba(23,34,29,0.17)] backdrop-blur-md">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[13px] bg-[#526A45]">
                    {featuredBook?.coverImage ? (
                      <img
                        src={featuredBook.coverImage}
                        alt={featuredBook.title || "Featured book"}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <img
                        src="/green-book.jpg"
                        alt="Green featured book"
                        className="h-full w-full object-cover"
                      />
                    )}

                    {/* BOOK SHINE */}
                    <motion.div
                      animate={{ x: ["-130%", "130%"] }}
                      transition={{
                        duration: 4.5,
                        repeat: Infinity,
                        repeatDelay: 2.5,
                        ease: "easeInOut",
                      }}
                      className="pointer-events-none absolute inset-y-0 w-[35%] skew-x-[-18deg] bg-white/10 blur-md"
                    />

                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-4 pt-16">
                      <p className="text-sm font-semibold text-white">
                        {featuredBook?.title || "Featured Book"}
                      </p>

                      <p className="mt-1 text-[11px] text-white/75">
                        {featuredBook?.author || "Explore your collection"}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* AVAILABLE CARD */}
              <motion.button
                onClick={() => router.push("/books")}
                initial={{ opacity: 0, x: 25 }}
                animate={{
                  opacity: 1,
                  x: 0,
                  y: [0, -6, 0],
                }}
                transition={{
                  opacity: { duration: 0.7, delay: 0.2 },
                  x: { duration: 0.7, delay: 0.2 },
                  y: {
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
                whileHover={{ scale: 1.03, y: -4 }}
                className="absolute right-[7%] top-[23%] z-30 flex w-[190px] items-center gap-3 rounded-[20px] border border-white/70 bg-white/75 p-4 text-left shadow-[0_20px_45px_rgba(23,34,29,0.11)] backdrop-blur-xl"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#DDE5CF] text-[#526A45]">
                  <BookOpen size={20} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-[11px] text-[#7B8178]">Book Titles</p>
<p className="mt-0.5 text-xl font-semibold tracking-[-0.04em] text-[#263128]">
  {loading ? "—" : books.length}
</p>
                </div>

                <ChevronRight size={17} className="text-[#89907F]" />
              </motion.button>

              {/* READERS CARD */}
              <motion.button
                onClick={() => router.push("/members")}
                initial={{ opacity: 0, x: 25 }}
                animate={{
                  opacity: 1,
                  x: 0,
                  y: [0, 7, 0],
                }}
                transition={{
                  opacity: { duration: 0.7, delay: 0.35 },
                  x: { duration: 0.7, delay: 0.35 },
                  y: {
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
                whileHover={{ scale: 1.03, y: -4 }}
                className="absolute bottom-[21%] right-[2%] z-30 flex w-[190px] items-center gap-3 rounded-[20px] border border-white/70 bg-white/75 p-4 text-left shadow-[0_20px_45px_rgba(23,34,29,0.11)] backdrop-blur-xl"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#DDE5CF] text-[#526A45]">
                  <Users size={20} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-[11px] text-[#7B8178]">Readers</p>
                  <p className="mt-0.5 text-xl font-semibold tracking-[-0.04em] text-[#263128]">
                    {loading ? "—" : members.length}
                  </p>
                </div>

                <ChevronRight size={17} className="text-[#89907F]" />
              </motion.button>

              {/* FLOATING SPARKLES */}
              <motion.div
                animate={{
                  rotate: [0, 12, 0],
                  y: [0, -8, 0],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute left-[55%] top-[15%] text-[#7D9364]"
              >
                <Sparkles size={22} strokeWidth={1.3} />
              </motion.div>

              <motion.div
                animate={{
                  rotate: [0, -14, 0],
                  y: [0, 7, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute bottom-[17%] left-[25%] text-[#7D9364]/60"
              >
                <Sparkles size={18} strokeWidth={1.2} />
              </motion.div>

              <motion.div
                animate={{
                  y: [0, -6, 0],
                  x: [0, 4, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute right-[30%] bottom-[13%] h-2 w-2 rounded-full bg-[#879B62]/50"
              />
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="px-5 pb-8 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
             <motion.button
  key={stat.label}
  type="button"
  onClick={() => {
    if (stat.label === "Readers") {
      router.push("/members");
    } else {
      router.push("/books");
    }
  }}
  initial={{ opacity: 0, y: 22 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{
    delay: 0.15 + index * 0.09,
    duration: 0.55,
  }}
  whileHover={{
    y: -5,
    transition: { duration: 0.2 },
  }}
  className="group w-full rounded-[22px] border border-[#DDDCD5] bg-white/75 p-5 text-left shadow-[0_8px_30px_rgba(23,34,29,0.04)] backdrop-blur-sm"
>
  <div className="flex items-start justify-between">
    <motion.div
      whileHover={{ rotate: 5, scale: 1.06 }}
      className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E7EBD9] text-[#526A45]"
    >
      <Icon size={19} strokeWidth={1.7} />
    </motion.div>

    <ArrowUpRight
      size={17}
      className="text-[#A2A69D] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
    />
  </div>

  <p className="mt-6 text-[11px] uppercase tracking-[0.14em] text-[#8A8F87]">
    {stat.label}
  </p>

  <motion.p
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 0.45 + index * 0.08 }}
    className="mt-1 text-3xl font-semibold tracking-[-0.05em] text-[#263128]"
  >
    {loading ? "—" : stat.value}
  </motion.p>

  <p className="mt-1 text-xs text-[#90958D]">{stat.detail}</p>
</motion.button>
            );
          })}
        </div>
      </section>

      {/* LOWER CONTENT */}
      <section className="px-5 pb-12 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[1.35fr_0.65fr]">
   
        </div>
      </section>






































{/* BOOK GALLERY: THE ALCOVE */}
<section
  aria-labelledby="gallery-title"
  className="mx-5 mb-12 sm:mx-8 lg:mx-10"
>
  <div className="relative mx-auto grid max-w-7xl overflow-hidden rounded-[28px] bg-[#E8EBD9] text-[#17221D] lg:grid-cols-[0.72fr_1.28fr]">

    {/* Wall text */}
    <div className="relative z-10 flex flex-col justify-between gap-8 px-6 pb-2 pt-9 sm:px-10 lg:py-12 lg:pl-12 lg:pr-4">
      <div>
        <h2
          id="gallery-title"
          className="max-w-[340px] font-serif text-4xl leading-[1.02] tracking-[-0.035em] sm:text-5xl"
        >
          The collection, on display
        </h2>
        <p className="mt-4 max-w-[300px] text-sm leading-6 text-[#304A28]/75">
          Explore the collection and discover your next great read.
        </p>
      </div>

      <div className="max-w-[320px] border-t border-[#304A28]/30 pt-5">
        <p className="text-xs text-[#607A45]">
          {books[0]?.category || "In the alcove"}
        </p>
        <p className="mt-2 line-clamp-2 font-serif text-2xl leading-tight">
          {books[0]?.title || "Your next great read"}
        </p>
        <p className="mt-1 text-sm italic text-[#496335]">
          {books[0]?.author || "From the eLibrary shelves"}
        </p>

        <button
          type="button"
          onClick={() => router.push("/books")}
          className="group mt-6 inline-flex items-center gap-3 rounded-full bg-[#304A28] py-2 pl-5 pr-2 text-sm text-[#F5F3EE] transition-colors duration-500 hover:bg-[#17221D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#304A28]"
        >
          Browse all books
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F3EE] text-[#17221D] transition-transform duration-500 group-hover:rotate-45">
            <ArrowUpRight size={16} />
          </span>
        </button>
      </div>
    </div>

    {/* Exhibition stage */}
    <motion.div
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.25 }}
      className="relative aspect-square w-full self-end sm:aspect-[16/11]"
    >
      {/* Arched alcove */}
      <motion.div
        variants={{
          hidden: { scaleY: 0.85, opacity: 0 },
          shown: { scaleY: 1, opacity: 1 },
        }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-[12%] left-[19%] h-[82%] w-[62%] origin-bottom rounded-t-full bg-[#496335] sm:left-[27%] sm:w-[46%]"
      >
        <div className="absolute inset-x-3 bottom-0 top-3 rounded-t-full border border-b-0 border-[#E8EBD9]/30" />
      </motion.div>

      {/* Books: the first entry is the centrepiece */}
      {[
        { place: "left-[27%] w-[46%] sm:left-[35%] sm:w-[30%] z-30", tilt: 0, delay: 0.2 },
        { place: "left-[3%] w-[31%] sm:left-[15%] sm:w-[23%] z-20", tilt: -4, delay: 0.38 },
        { place: "left-[66%] w-[31%] sm:left-[62%] sm:w-[24%] z-20", tilt: 3, delay: 0.5 },
        { place: "hidden sm:block left-[2%] w-[17%] z-10", tilt: -2, delay: 0.64 },
        { place: "hidden sm:block left-[81%] w-[17%] z-10", tilt: 5, delay: 0.76 },
      ].map((slot, index) => {
        const book = books[index];
        const isLead = index === 0;

        return (
          <motion.div
            key={index}
            variants={{
              hidden: { opacity: 0, y: 50 },
              shown: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: 1,
                  delay: slot.delay,
                  ease: [0.22, 1, 0.36, 1],
                },
              },
            }}
            className={`absolute bottom-[12%] hover:z-40 focus-within:z-40 ${slot.place}`}
          >
            {/* Only the centrepiece drifts */}
            <motion.div
              animate={isLead ? { y: [0, -7, 0] } : undefined}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="motion-reduce:!transform-none"
            >
              <motion.div
                tabIndex={0}
                role="group"
                aria-label={`${book?.title || "Book"}${book?.author ? ` by ${book.author}` : ""}`}
                initial="rest"
                animate="rest"
                whileHover="lift"
                whileFocus="lift"
                whileTap="lift"
                className="group relative cursor-pointer outline-none"
              >
                {/* Contact shadow stays on the ledge */}
                <motion.div
                  variants={{
                    rest: { opacity: 0.45, scaleX: 1 },
                    lift: { opacity: 0.2, scaleX: 0.75 },
                  }}
                  className="absolute -bottom-2 left-[4%] h-4 w-full rounded-[50%] bg-[#17221D] blur-md"
                />

                <motion.div
                  variants={{
                    rest: { y: 0, rotate: slot.tilt, scale: 1 },
                    lift: { y: -18, rotate: 0, scale: 1.05 },
                  }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="relative aspect-[2/3] origin-bottom"
                >
                  {/* Page block */}
                  <div className="absolute -right-[5px] bottom-[3px] top-[3px] w-[7px] rounded-r-sm bg-[repeating-linear-gradient(90deg,#F5F3EE_0px,#F5F3EE_1px,#C9C8BA_2px)]" />

                  <div className="relative h-full w-full overflow-hidden rounded-l-[3px] rounded-r-md bg-[#304A28] shadow-[18px_22px_40px_-12px_rgba(23,34,29,0.45)] ring-offset-2 group-focus-visible:ring-2 group-focus-visible:ring-[#17221D]">
                    <img
                      src={book?.coverImage || "/green-book.jpg"}
                      alt={book?.title || "Book cover"}
                      className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
                    />

                    {/* Spine crease */}
                    <div className="absolute inset-y-0 left-0 w-[9%] bg-gradient-to-r from-black/35 via-white/15 to-transparent" />

                    {/* Caption for the surrounding books */}
                    {!isLead && (
                      <div className="absolute inset-x-0 bottom-0 translate-y-full bg-[#17221D]/95 p-2 text-[#F5F3EE] transition-transform duration-500 group-hover:translate-y-0 group-focus:translate-y-0 sm:p-3">
                        <p className="line-clamp-2 font-serif text-xs leading-tight sm:text-sm">
                          {book?.title || "Waiting to be read"}
                        </p>
                        <p className="mt-1 truncate text-[10px] text-[#D9E2C7]">
                          {book?.author || "eLibrary"}
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        );
      })}

      {/* Display ledge */}
      <div className="absolute inset-x-0 bottom-0 h-[12%] border-t-[6px] border-[#304A28] bg-[#DCE0CA] shadow-[inset_0_12px_18px_-12px_rgba(23,34,29,0.45)]" />
    </motion.div>
  </div>
</section>





{/* PULL A BOOK FROM THE SHELF */}
<section aria-labelledby="shelf-title" className="mx-5 mb-12 sm:mx-8 lg:mx-10">
  <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] bg-[#17221D] px-5 py-9 text-[#F5F3EE] sm:px-10 lg:px-12 lg:py-12">

    {/* Heading */}
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h2
          id="shelf-title"
          className="font-serif text-4xl leading-[1.02] tracking-[-0.035em] sm:text-5xl"
        >
          Pull one off the shelf
        </h2>
        <p className="mt-3 max-w-md text-sm leading-6 text-[#E8EBD9]/70">
  Choose a book to explore its details and start reading online.
</p>
      </div>

      <button
        type="button"
        onClick={() => router.push("/books")}
        className="inline-flex w-fit items-center gap-2 border-b border-[#E8EBD9]/40 pb-1 text-sm transition-colors hover:border-[#E8EBD9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        See the full library
        <ArrowUpRight size={15} />
      </button>
    </div>

    {/* Shelf: a stack on mobile, standing books on desktop */}
    <fieldset className="relative mt-10 min-w-0">
      <legend className="sr-only">Choose a book to open</legend>

      <div className="flex flex-col gap-1.5 lg:h-[420px] lg:flex-row lg:items-end">
        {(books.length ? books.slice(0, 7) : [{}]).map((book, index) => {
          const looks = [
            "bg-[#496335] text-[#F5F3EE] lg:h-[370px]",
            "bg-[#E8EBD9] text-[#17221D] lg:h-[335px]",
            "bg-[#607A45] text-white lg:h-[385px]",
            "bg-[#F5F3EE] text-[#17221D] lg:h-[350px]",
            "bg-[#304A28] text-[#F5F3EE] lg:h-[395px]",
            "bg-[#718B50] text-[#17221D] lg:h-[325px]",
            "bg-[#E8EBD9] text-[#17221D] lg:h-[360px]",
          ];
          const isReadable =
  book.isReadable || book.bookPdf || book.readUrl;

          return (
            <div key={book._id || book.id || index} className="contents">
              {/* The radio button remembers which book is open */}
              <input
                type="radio"
                name="open-book"
                id={`shelf-book-${index}`}
                defaultChecked={index === 0}
                aria-label={book.title || "Library book"}
                className="peer sr-only"
              />

              <motion.label
                htmlFor={`shelf-book-${index}`}
                initial={{ opacity: 0, y: -28 }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  transition: { delay: index * 0.08, type: "spring", stiffness: 160, damping: 18 },
                }}
                viewport={{ once: true }}
                whileHover={{ y: -8, transition: { type: "spring", stiffness: 300, damping: 20 } }}
                className={`relative block h-14 w-full shrink-0 cursor-pointer overflow-hidden rounded-md shadow-[0_12px_24px_rgba(0,0,0,0.35)] transition-[height,flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] peer-checked:h-[260px] peer-checked:cursor-default peer-checked:[&>[data-spine]]:pointer-events-none peer-checked:[&>[data-spine]]:opacity-0 peer-checked:[&>[data-open]]:visible peer-checked:[&>[data-open]]:opacity-100 peer-focus-visible:ring-2 peer-focus-visible:ring-[#D9E2C7] lg:min-w-0 lg:shrink lg:grow-0 lg:basis-16 lg:peer-checked:h-[400px] lg:peer-checked:grow ${looks[index]}`}
              >
                {/* Closed: the spine */}
                <span
                  data-spine
                  className="absolute inset-0 flex items-center justify-between gap-4 px-5 transition-opacity duration-300 lg:flex-col lg:px-0 lg:py-5"
                >
                  <span className="truncate font-serif text-base lg:max-h-[240px] lg:[writing-mode:vertical-rl]">
                    {book.title || "Your next read"}
                  </span>
                  <span className="h-6 w-px shrink-0 bg-current opacity-40 lg:h-px lg:w-7" />
                </span>

                {/* Open: cover and details */}
                <span
                  data-open
                  className="invisible absolute inset-0 flex gap-4 bg-[#F5F3EE] p-4 text-[#17221D] opacity-0 transition-all delay-200 duration-500 sm:gap-6 sm:p-6"
                >
                  <motion.span
                    whileHover={{ rotate: -3, scale: 1.04 }}
                    transition={{ type: "spring", stiffness: 220, damping: 14 }}
                    className="block aspect-[2/3] w-[34%] max-w-[190px] shrink-0 self-center overflow-hidden rounded-r-lg rounded-l-sm shadow-[14px_18px_30px_-10px_rgba(23,34,29,0.5)]"
                  >
                    <img
                      src={book.coverImage || "/green-book.jpg"}
                      alt={book.title || "Book cover"}
                      className="h-full w-full object-cover"
                    />
                  </motion.span>

                  <span className="flex min-w-0 flex-1 flex-col justify-center">
                    <span className="block text-xs text-[#607A45]">
                      {book.category || "Library collection"}
                    </span>
                    <span className="mt-2 line-clamp-3 font-serif text-xl leading-tight sm:text-3xl">
                      {book.title || "Your next read"}
                    </span>
                    <span className="mt-2 line-clamp-2 text-sm italic text-[#496335]">
                      {book.author || "Author not listed"}
                    </span>

                    <span className="mt-5 flex items-center gap-2 border-t border-[#304A28]/20 pt-3 text-xs sm:text-sm">
  <span
    className={`h-2 w-2 shrink-0 rounded-full ${
      isReadable ? "bg-[#607A45]" : "border border-[#304A28]"
    }`}
  />

  {isReadable
    ? "Available to read online"
    : "Book details available"}
</span>
                  </span>
                </span>
              </motion.label>
            </div>
          );
        })}
      </div>

      {/* Wooden-style ledge, kept in the green palette */}
      <div className="mt-2 h-2.5 rounded-sm bg-[#304A28] shadow-[0_14px_24px_rgba(0,0,0,0.4)]" />
    </fieldset>
  </div>
</section>















{/* FOOTER: THE LAST PAGE */}
<footer className="relative mt-8 overflow-hidden rounded-t-[32px] bg-[#17221D] text-[#F5F3EE]">
  {/* Bookmark ribbon: back to top */}
  <motion.button
    type="button"
    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    aria-label="Back to the top"
    initial={{ height: 76 }}
    whileHover={{ height: 100 }}
    whileFocus={{ height: 100 }}
    transition={{ type: "spring", stiffness: 260, damping: 18 }}
    className="absolute right-6 top-0 flex w-11 items-end justify-center bg-[#607A45] pb-5 text-white [clip-path:polygon(0_0,100%_0,100%_100%,50%_82%,0_100%)] sm:right-12"
  >
    <ArrowRight size={18} className="-rotate-90" />
  </motion.button>

  <div className="mx-auto max-w-7xl px-6 pt-16 sm:px-10 lg:px-12 lg:pt-20">
    <div className="grid gap-12 lg:grid-cols-2 lg:gap-24">
      {/* Closing statement */}
      <div>
        <h2 className="max-w-md font-serif text-4xl leading-[1.08] tracking-[-0.03em] sm:text-5xl">
          Discover stories. Keep knowledge close.
        </h2>
        <p className="mt-5 max-w-sm text-sm leading-7 text-[#E8EBD9]/70">
  A quiet home for your books, your readers and every story worth
  discovering.
</p>
      </div>

      {/* Navigation, set like a table of contents */}
      <nav aria-label="Footer">
        <p className="mb-2 font-serif text-lg italic text-[#718B50]">
          Contents
        </p>

        <ul>
          {[
            { label: "Explore Books", note: "The collection", href: "/books" },
            { label: "Members", note: "Our readers", href: "/members" },
            { label: "Discover Books", note: "Find your next read", href: "/books/discover" },
            { label: "Dashboard", note: "The overview", href: "/dashboard" },
          ].map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="group flex items-end gap-3 py-3.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E8EBD9]"
              >
                <span className="font-serif text-xl transition-transform duration-300 group-hover:translate-x-2 sm:text-2xl">
                  {item.label}
                </span>
                {/* Dotted leader */}
                <span className="mb-1.5 flex-1 border-b border-dotted border-[#718B50]/60 transition-colors group-hover:border-[#E8EBD9]" />
                <span className="hidden text-xs text-[#E8EBD9]/60 sm:block">
                  {item.note}
                </span>
                <ArrowUpRight
                  size={16}
                  className="mb-0.5 shrink-0 text-[#718B50] transition-all duration-300 group-hover:-translate-y-1 group-hover:text-[#F5F3EE]"
                />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>

    {/* An open book, drawn in one line as you arrive */}
    <svg
      viewBox="0 0 1200 70"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="mt-14 h-12 w-full sm:h-16"
      fill="none"
    >
      <motion.path
        d="M0 50 H440 C500 8 565 12 600 52 C635 12 700 8 760 50 H1200"
        stroke="#718B50"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 2.2, ease: "easeInOut" }}
      />
    </svg>

    {/* Large wordmark */}
    <div className="overflow-hidden">
      <motion.p
        initial={{ y: "60%", opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="select-none pb-4 text-center font-serif text-[clamp(4.5rem,19vw,15rem)] leading-none tracking-[-0.06em] text-[#E8EBD9]"
      >
        eLibrary
      </motion.p>
    </div>

    {/* Closing line */}
    <div className="flex flex-col items-center justify-between gap-3 border-t border-[#E8EBD9]/15 py-6 text-center text-xs text-[#E8EBD9]/60 sm:flex-row">
      <p className="flex items-center gap-2">
        <BookOpen size={15} />© {new Date().getFullYear()} eLibrary
      </p>
      <p className="font-serif text-sm italic">
        The end of the page, not of the story.
      </p>
    </div>
  </div>
</footer>



    </main>
  );
}
