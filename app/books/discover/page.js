"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Search,
  Plus,
  ExternalLink,
  Loader2,
  Sparkles,
  Library,
} from "lucide-react";
import { motion } from "framer-motion";

export default function DiscoverBooksPage() {
  const router = useRouter();

  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [addingId, setAddingId] = useState(null);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  const [pdfInfo, setPdfInfo] = useState({});

  const [modal, setModal] = useState({
    open: false,
    title: "",
    message: "",
    type: "error",
  });

  function showModal(title, message, type = "error") {
    setModal({
      open: true,
      title,
      message,
      type,
    });
  }

  function closeModal() {
    setModal({
      open: false,
      title: "",
      message: "",
      type: "error",
    });
  }

  async function searchBooks(e) {
    e?.preventDefault();

    const trimmedQuery = query.trim();

    if (!trimmedQuery) {
      setError("Please enter a book title or author.");
      return;
    }

    setLoading(true);
    setError("");
    setSearched(true);
    setPdfInfo({});

    try {
      const url =
        `https://openlibrary.org/search.json?q=${encodeURIComponent(
          trimmedQuery,
        )}` +
        `&fields=key,title,author_name,first_publish_year,isbn,cover_i,subject,ebook_access,ia` +
        `&limit=12`;

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Failed to search Open Library.");
      }

      const data = await response.json();
      const results = data.docs || [];

      setBooks(results);

      const initialPdfInfo = {};

      results.forEach((book) => {
        initialPdfInfo[book.key] = {
          status: "checking",
          url: "",
        };
      });

      setPdfInfo(initialPdfInfo);

      const pdfResults = await Promise.all(
        results.map(async (book) => {
          const info = await getPdfInfo(book);

          return {
            key: book.key,
            info,
          };
        }),
      );

      setPdfInfo((prev) => {
        const updated = { ...prev };

        pdfResults.forEach(({ key, info }) => {
          updated[key] = info;
        });

        return updated;
      });
    } catch (error) {
      console.error("Open Library search error:", error);
      setBooks([]);
      setPdfInfo({});
      setError("Books search nahi ho saki. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function getIsbn(book) {
    return (
      book.isbn?.find((isbn) => isbn?.length === 13) ||
      book.isbn?.find((isbn) => isbn?.length === 10) ||
      ""
    );
  }

  function getCover(book) {
    if (!book.cover_i) {
      return "";
    }

    return `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`;
  }

  function getAuthor(book) {
    return book.author_name?.slice(0, 2).join(", ") || "Unknown Author";
  }

  function getCategory(book) {
    return book.subject?.[0] || "General";
  }

  function getReadUrl(book) {
    if (!book.ia?.length) {
      return null;
    }

    return `https://archive.org/details/${book.ia[0]}`;
  }

  async function getPdfInfo(book) {
    if (!book.ia?.length) {
      return {
        status: "unavailable",
        url: "",
      };
    }

    try {
      const identifier = book.ia[0];

      const response = await fetch(
        `https://archive.org/metadata/${identifier}`,
      );

      if (!response.ok) {
        return {
          status: "unavailable",
          url: "",
        };
      }

      const data = await response.json();
      const metadata = data.metadata || {};

      const restrictedValue = String(
        metadata["access-restricted-item"] ||
          metadata["access_restricted_item"] ||
          "",
      ).toLowerCase();

      const rights = String(metadata.rights || "").toLowerCase();

      const loanStatus = String(
        metadata["loans__status"] || metadata["loan_status"] || "",
      ).toLowerCase();

      const isRestricted =
        restrictedValue === "true" ||
        restrictedValue === "1" ||
        restrictedValue === "borrow" ||
        restrictedValue.includes("restricted") ||
        rights.includes("restricted") ||
        rights.includes("borrow") ||
        rights.includes("controlled") ||
        loanStatus.includes("borrow") ||
        loanStatus.includes("restricted");

      if (isRestricted) {
        return {
          status: "unavailable",
          url: "",
        };
      }

      const files = Array.isArray(data.files) ? data.files : [];

      const pdfFiles = files.filter((file) => {
        const fileName = String(file.name || "").toLowerCase();

        return (
          fileName.endsWith(".pdf") &&
          file.private !== "true" &&
          file.private !== true
        );
      });

      if (!pdfFiles.length) {
        return {
          status: "unavailable",
          url: "",
        };
      }

      const preferredPdf =
        pdfFiles.find((file) => {
          const fileName = String(file.name || "").toLowerCase();

          return (
            !fileName.includes("_text.pdf") && !fileName.includes("_djvu.pdf")
          );
        }) || pdfFiles[0];

      const pdfUrl = `https://archive.org/download/${identifier}/${encodeURIComponent(
        preferredPdf.name,
      )}`;

      return {
        status: "available",
        url: pdfUrl,
      };
    } catch (error) {
      console.error("PDF information error:", error);

      return {
        status: "unavailable",
        url: "",
      };
    }
  }

  async function addToLibrary(book) {
    const isbn = getIsbn(book);
    const readUrl = getReadUrl(book);
    const currentPdfInfo = pdfInfo[book.key];

    if (!isbn) {
      showModal(
        "Unable to Add Book",
        `"${book.title}" cannot be added because Open Library did not provide an ISBN for this book.`,
        "error",
      );
      return;
    }

    if (
      !currentPdfInfo ||
      currentPdfInfo.status !== "available" ||
      !currentPdfInfo.url
    ) {
      showModal(
        "PDF Unavailable",
        `"${book.title}" does not have a publicly accessible PDF, so it was not added to your library.`,
        "error",
      );
      return;
    }

    setAddingId(book.key);
    setError("");

    try {
      const response = await fetch("/api/books", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: book.title || "Untitled",
          author: getAuthor(book),
          isbn,
          category: getCategory(book),
          quantity: 1,
          availableQuantity: 1,
          description: "Imported from Open Library.",
          coverImage: getCover(book),
          publishedYear: book.first_publish_year || null,
          openLibraryKey: book.key || "",
          archiveId: book.ia?.[0] || "",
          readUrl: readUrl || "",
          bookPdf: currentPdfInfo.url,
          isReadable: true,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        console.error("Add book API error:", data);

        showModal(
          "Unable to Add Book",
          data.message ||
            data.error ||
            "The book could not be added to your library.",
          "error",
        );
        return;
      }

      setBooks((prev) => prev.filter((item) => item.key !== book.key));

      setPdfInfo((prev) => {
        const updated = { ...prev };
        delete updated[book.key];
        return updated;
      });

      showModal(
        "Book Added",
        `"${book.title}" has been added to your library successfully.`,
        "success",
      );
    } catch (error) {
      console.error("Add library error:", error);

      showModal(
        "Unable to Add Book",
        "Something went wrong while adding this book. Please try again.",
        "error",
      );
    } finally {
      setAddingId(null);
    }
  }

  return (
    <>
      {modal.open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1F2919]/35 px-5 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-md rounded-[26px] border border-white/80 bg-[#F8F9F4] p-6 text-center shadow-[0_25px_80px_rgba(48,74,40,0.18)]"
          >
            <div
              className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl ${
                modal.type === "success"
                  ? "bg-[#E8EBD9] text-[#617A38]"
                  : "bg-red-50 text-red-600"
              }`}
            >
              {modal.type === "success" ? (
                <BookOpen size={25} />
              ) : (
                <Library size={25} />
              )}
            </div>

            <h2 className="mt-5 text-xl font-semibold text-[#304A28]">
              {modal.title}
            </h2>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#27301D]/55">
              {modal.message}
            </p>

            <button
              type="button"
              onClick={closeModal}
              className="mt-6 w-full rounded-xl bg-[#617A38] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#4F662E]"
            >
              Okay
            </button>
          </motion.div>
        </div>
      )}

      <div className="relative min-h-screen overflow-hidden bg-[#EEF0E4] text-[#27301D]">
        {/* Background glows */}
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

        <main className="relative z-10 mx-auto max-w-7xl px-5 py-7 sm:px-8 lg:px-10 lg:py-10">
          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 flex flex-wrap items-center gap-3"
          >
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

            <button
              type="button"
              onClick={() => router.push("/books")}
              className="group flex items-center gap-2 rounded-full border border-[#304A28]/10 bg-white/70 px-4 py-2.5 text-sm font-medium text-[#304A28] shadow-sm backdrop-blur-sm transition-all hover:-translate-x-0.5 hover:bg-white"
            >
              <ArrowLeft
                size={15}
                className="transition-transform duration-300 group-hover:-translate-x-0.5"
              />
              Books
            </button>
          </motion.div>

          {/* Hero */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative mb-8 overflow-hidden rounded-[28px] border border-white/80 bg-white/55 px-6 py-8 shadow-[0_20px_60px_rgba(62,79,38,0.09)] backdrop-blur-xl sm:px-9 sm:py-10"
          >
            <div className="relative z-10 max-w-3xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#617A38]/10 bg-[#E8EBD9]/80 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#617A38]">
                <Sparkles size={13} />
                Open Library
              </div>

              <h1 className="text-3xl font-semibold tracking-tight text-[#304A28] sm:text-4xl lg:text-5xl">
                Discover Books
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#27301D]/55 sm:text-base">
                Search millions of library records and bring the books you love
                into your own collection.
              </p>
            </div>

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
                    duration: 7 + index,
                    delay: index * 1.1,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute bottom-12 h-5 w-4 rounded-[2px] rounded-tr-lg bg-[#8ea36fce]"
                />
              ))}
            </div>

            {/* Floating cards */}
            <motion.div
              animate={{
                y: [0, -10, 0],
                rotate: [2, 0, 2],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute right-[8%] top-8 hidden h-32 w-24 overflow-hidden rounded-xl border border-white/80 bg-[#304A28] p-2 shadow-xl lg:block"
            >
              <div className="flex h-full flex-col justify-between rounded-lg bg-[#496335] p-3 text-white">
                <Library size={19} />

                <div>
                  <p className="text-[9px] uppercase tracking-[0.15em] text-white/60">
                    Explore
                  </p>

                  <p className="mt-1 text-xs font-semibold leading-4">
                    Find your next read
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{
                y: [0, 12, 0],
                rotate: [-3, -1, -3],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute right-[22%] top-20 hidden h-24 w-36 rounded-2xl border border-white/70 bg-[#F5F3EE]/90 p-4 shadow-lg backdrop-blur-md lg:block"
            >
              <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#718B50]">
                Discovery
              </p>

              <p className="mt-2 text-sm font-semibold text-[#304A28]">
                Thousands of stories
              </p>

              <div className="mt-3 flex gap-1">
                <span className="h-1.5 w-8 rounded-full bg-[#7ead5a]" />
                <span className="h-1.5 w-5 rounded-full bg-[#D5DEC0]" />
              </div>
            </motion.div>

            {/* Wave */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-40 overflow-hidden sm:h-48"
            >
              {[
                {
                  color: "#7ead5a",
                  speed: 18,
                  height: "h-2/4",
                  from: "0%",
                  to: "-50%",
                },
                {
                  color: "#678054",
                  speed: 13,
                  height: "h-1/3",
                  from: "-50%",
                  to: "0%",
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
          </motion.section>

          {/* Search */}
          <motion.form
            onSubmit={searchBooks}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8 rounded-[24px] border border-white/80 bg-white/65 p-4 shadow-[0_15px_45px_rgba(62,79,38,0.08)] backdrop-blur-xl sm:p-5"
          >
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#617A38]"
                />

                <input
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setError("");
                  }}
                  placeholder="Search by title or author..."
                  className="w-full rounded-2xl border border-[#DCE3C8] bg-[#F8F9F4] py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-[#617A38] focus:bg-white focus:ring-2 focus:ring-[#DCE3C8]"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center gap-2 rounded-2xl bg-[#617A38] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#4F662E] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Searching...
                  </>
                ) : (
                  <>
                    <Search size={18} />
                    Search Books
                  </>
                )}
              </button>
            </div>
          </motion.form>

          {/* Error */}
          {error && (
            <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          {/* Results */}
          {loading ? (
            <div className="flex min-h-[280px] items-center justify-center rounded-[28px] border border-white/80 bg-white/55 backdrop-blur-xl">
              <div className="flex flex-col items-center gap-3 text-[#617A38]">
                <Loader2 size={30} className="animate-spin" />

                <p className="text-sm font-medium">Discovering books...</p>
              </div>
            </div>
          ) : books.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {books.map((book, index) => {
                const cover = getCover(book);
                const readUrl = getReadUrl(book);
                const currentPdfInfo = pdfInfo[book.key];
                const pdfStatus = currentPdfInfo?.status || "checking";

                return (
                  <motion.article
                    key={`${book.key}-${index}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: Math.min(index * 0.04, 0.3),
                    }}
                    className="group overflow-hidden rounded-[24px] border border-white/80 bg-white/70 p-3 shadow-[0_15px_45px_rgba(62,79,38,0.08)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_55px_rgba(62,79,38,0.13)]"
                  >
                    <div className="relative flex h-64 items-center justify-center overflow-hidden rounded-[18px] bg-[#E8EBD9]">
                      {cover ? (
                        <img
                          src={cover}
                          alt={book.title || "Book cover"}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <BookOpen size={48} className="text-[#718B50]/50" />
                      )}

                      <div className="absolute left-3 top-3 rounded-full bg-[#304A28]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                        {book.first_publish_year || "Classic"}
                      </div>

                      <div
                        className={`absolute right-3 top-3 rounded-full px-3 py-1 text-[10px] font-semibold shadow-sm backdrop-blur-sm ${
                          pdfStatus === "available"
                            ? "bg-white/90 text-[#496335]"
                            : pdfStatus === "unavailable"
                              ? "bg-red-50/95 text-red-600"
                              : "bg-[#F5F3EE]/95 text-[#7A765D]"
                        }`}
                      >
                        {pdfStatus === "available"
                          ? "✓ Public PDF"
                          : pdfStatus === "unavailable"
                            ? "✕ PDF unavailable"
                            : "Checking PDF..."}
                      </div>
                    </div>

                    <div className="px-2 pb-2 pt-4">
                      <h2 className="line-clamp-2 min-h-[48px] text-base font-semibold leading-6 text-[#304A28]">
                        {book.title || "Untitled"}
                      </h2>

                      <p className="mt-1 line-clamp-1 text-sm text-[#27301D]/55">
                        {getAuthor(book)}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-2">
                        <span className="rounded-full bg-[#E8EBD9] px-2.5 py-1 text-[10px] font-medium text-[#496335]">
                          {getCategory(book)}
                        </span>

                        {getIsbn(book) && (
                          <span className="rounded-full bg-[#F5F3EE] px-2.5 py-1 text-[10px] font-medium text-[#27301D]/50">
                            ISBN
                          </span>
                        )}
                      </div>

                      <div className="mt-4 flex gap-2">
                        <button
                          type="button"
                          onClick={() => addToLibrary(book)}
                          disabled={
                            addingId === book.key || pdfStatus !== "available"
                          }
                          className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#617A38] px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-[#4F662E] disabled:cursor-not-allowed disabled:opacity-45"
                        >
                          {addingId === book.key ? (
                            <Loader2 size={15} className="animate-spin" />
                          ) : pdfStatus === "checking" ? (
                            <Loader2 size={15} className="animate-spin" />
                          ) : (
                            <Plus size={15} />
                          )}

                          {addingId === book.key
                            ? "Adding..."
                            : pdfStatus === "checking"
                              ? "Checking..."
                              : pdfStatus === "unavailable"
                                ? "PDF unavailable"
                                : "Add to Library"}
                        </button>

                        {readUrl && (
                          <a
                            href={readUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center rounded-xl border border-[#DCE3C8] bg-white px-3 py-2.5 text-[#496335] transition hover:bg-[#F5F3EE]"
                            title="Read online"
                          >
                            <ExternalLink size={16} />
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          ) : searched ? (
            <div className="flex min-h-[280px] flex-col items-center justify-center rounded-[28px] border border-white/80 bg-white/55 px-6 text-center backdrop-blur-xl">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8EBD9] text-[#617A38]">
                <BookOpen size={28} />
              </div>

              <h2 className="mt-5 text-xl font-semibold text-[#304A28]">
                No books found
              </h2>

              <p className="mt-2 max-w-md text-sm leading-6 text-[#27301D]/50">
                Try another title, author name, or a simpler search.
              </p>
            </div>
          ) : (
            <div className="flex min-h-[280px] flex-col items-center justify-center rounded-[28px] border border-white/80 bg-white/55 px-6 text-center backdrop-blur-xl">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8EBD9] text-[#617A38]">
                <Search size={28} />
              </div>

              <h2 className="mt-5 text-xl font-semibold text-[#304A28]">
                Start discovering
              </h2>

              <p className="mt-2 max-w-md text-sm leading-6 text-[#27301D]/50">
                Search for a book or author above and explore the Open Library
                collection.
              </p>
            </div>
          )}
        </main>
      </div>
    </>
  );
}
