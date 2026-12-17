"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, BookOpen, Download, ExternalLink } from "lucide-react";

export default function ReadBook() {
  const params = useParams();
  const router = useRouter();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!params?.id) return;

    async function fetchBook() {
      try {
        const response = await fetch(`/api/books/${params.id}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Book not found");
        }

        setBook(data);
      } catch (error) {
        console.error("Read book error:", error);
        setError("Unable to open this book.");
      } finally {
        setLoading(false);
      }
    }

    fetchBook();
  }, [params?.id]);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#F5F3EE] flex items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#607A45]/20 border-t-[#607A45]" />
          <p className="text-[#496335]">Opening your book...</p>
        </div>
      </main>
    );
  }

  if (error || !book) {
    return (
      <main className="min-h-screen bg-[#F5F3EE] flex items-center justify-center px-6">
        <div className="max-w-md text-center">
          <BookOpen className="mx-auto mb-5 h-12 w-12 text-[#607A45]" />

          <h1 className="text-2xl font-semibold text-[#17221D]">
            Book not found
          </h1>

          <p className="mt-2 text-[#607A45]">
            {error || "This book could not be opened."}
          </p>

          <button
            onClick={() => router.push("/books")}
            className="mt-6 rounded-xl bg-[#304A28] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#496335]"
          >
            Back to Books
          </button>
        </div>
      </main>
    );
  }

  if (!book.bookPdf) {
    return (
      <main className="min-h-screen bg-[#F5F3EE] flex items-center justify-center px-6">
        <div className="max-w-md text-center">
          <BookOpen className="mx-auto mb-5 h-12 w-12 text-[#607A45]" />

          <h1 className="text-2xl font-semibold text-[#17221D]">
            Reading copy not available
          </h1>

          <p className="mt-2 text-[#607A45]">
            This book does not have a PDF uploaded yet.
          </p>

          <button
            onClick={() => router.push(`/books/details/${book._id}`)}
            className="mt-6 rounded-xl bg-[#304A28] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#496335]"
          >
            Back to Book
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F5F3EE]">
      <header className="sticky top-0 z-20 border-b border-[#304A28]/10 bg-[#F5F3EE]/95 px-5 py-4 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <button
            onClick={() => router.push(`/books/details/${book._id}`)}
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-[#304A28] transition hover:bg-[#E8EBD9]"
          >
            <ArrowLeft size={18} />
            Back to Book
          </button>

          <div className="hidden text-center sm:block">
            <p className="text-xs uppercase tracking-[0.2em] text-[#607A45]">
              Now Reading
            </p>

            <h1 className="max-w-md truncate text-lg font-semibold text-[#17221D]">
              {book.title}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={book.bookPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl border border-[#304A28]/15 bg-white px-3 py-2 text-sm font-medium text-[#304A28] transition hover:bg-[#E8EBD9]"
            >
              <ExternalLink size={17} />
              <span className="hidden sm:inline">Open</span>
            </a>

            <a
              href={book.bookPdf}
              download
              className="flex items-center gap-2 rounded-xl bg-[#304A28] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#496335]"
            >
              <Download size={17} />
              <span className="hidden sm:inline">Download</span>
            </a>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 py-5 sm:px-6">
        <div className="mb-4 rounded-2xl border border-[#304A28]/10 bg-white px-5 py-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8EBD9] text-[#496335]">
              <BookOpen size={20} />
            </div>

            <div className="min-w-0">
              <h2 className="truncate font-semibold text-[#17221D]">
                {book.title}
              </h2>
              <p className="text-sm text-[#607A45]">
                {book.author}
              </p>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#304A28]/10 bg-[#26332B] shadow-xl">
          <iframe
            src={book.bookPdf}
            title={`Reading ${book.title}`}
            className="h-[calc(100vh-190px)] min-h-[650px] w-full"
          />
        </div>
      </section>
    </main>
  );
}