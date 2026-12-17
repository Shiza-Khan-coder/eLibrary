"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  ArrowLeft,
  ArrowUpRight,
  Save,
  Image as ImageIcon,
  Upload,
  Link2,
  Sparkles,
  X,
  FileText,
} from "lucide-react";
import { motion } from "framer-motion";

export default function AddBookPage() {
  const router = useRouter();
  const fileInputRef = useRef(null);
  const pdfInputRef = useRef(null);

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "",
    isbn: "",
    quantity: "",
    publishedYear: "",
    description: "",
    coverImage: "",
    bookPdf: "",
  });

  const [loading, setLoading] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [pdfUploading, setPdfUploading] = useState(false);
  const [pdfName, setPdfName] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "coverImage") {
      setImageError(false);
      setUploadError("");
    }
  }

  function handleImageUpload(e) {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setUploadError("Please select a valid image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setUploadError("Image should be smaller than 5MB.");
      return;
    }

    setUploadError("");
    setImageError(false);

    const reader = new FileReader();

    reader.onload = () => {
      const image = new Image();

      image.onload = () => {
        const maxWidth = 700;
        const maxHeight = 900;

        let width = image.width;
        let height = image.height;

        if (width > maxWidth) {
          height = (height * maxWidth) / width;
          width = maxWidth;
        }

        if (height > maxHeight) {
          width = (width * maxHeight) / height;
          height = maxHeight;
        }

        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        canvas.width = width;
        canvas.height = height;

        context.drawImage(image, 0, 0, width, height);

        const compressedImage = canvas.toDataURL("image/jpeg", 0.78);

        setFormData((prev) => ({
          ...prev,
          coverImage: compressedImage,
        }));
      };

      image.src = reader.result;
    };

    reader.readAsDataURL(file);
  }

  function removeCoverImage() {
    setFormData((prev) => ({
      ...prev,
      coverImage: "",
    }));

    setImageError(false);
    setUploadError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  async function handlePdfUpload(e) {
    const file = e.target.files?.[0];

    if (!file) return;

    if (file.type !== "application/pdf") {
      setUploadError("Please select a valid PDF file.");
      return;
    }

    if (file.size > 20 * 1024 * 1024) {
      setUploadError("PDF should be smaller than 20MB.");
      return;
    }

    setPdfUploading(true);
    setUploadError("");

    try {
      const uploadData = new FormData();
      uploadData.append("file", file);

      const response = await fetch("/api/books/upload", {
        method: "POST",
        body: uploadData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "PDF upload failed.");
      }

      setFormData((prev) => ({
        ...prev,
        bookPdf: data.url,
      }));

      setPdfName(file.name);
    } catch (error) {
      console.error("PDF upload error:", error);
      setUploadError(error.message || "PDF upload failed.");
      setPdfName("");
    } finally {
      setPdfUploading(false);
    }
  }

  function removePdf() {
    setFormData((prev) => ({
      ...prev,
      bookPdf: "",
    }));

    setPdfName("");

    if (pdfInputRef.current) {
      pdfInputRef.current.value = "";
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (pdfUploading) {
      alert("Please wait for the PDF upload to finish.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/books", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          quantity: Number(formData.quantity),
          availableQuantity: Number(formData.quantity),
          publishedYear: formData.publishedYear
            ? Number(formData.publishedYear)
            : null,
          isReadable: Boolean(formData.bookPdf),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Failed to add book");
        return;
      }

      alert("Book added successfully! 📚");
      router.push("/books");
      router.refresh();
    } catch (error) {
      console.error("Add book error:", error);
      alert("Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-2xl border border-[#DCE3C8] bg-[#F8F9F4] px-4 py-3.5 text-sm text-[#27301D] outline-none transition duration-300 placeholder:text-[#27301D]/35 focus:border-[#617A38] focus:bg-white focus:ring-2 focus:ring-[#DCE3C8]";

  const labelClass =
    "mb-2 block text-sm font-semibold text-[#3E4F26]";

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#EEF0E4] text-[#27301D]">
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

      <main className="relative z-10 mx-auto max-w-6xl px-5 py-7 sm:px-8 lg:px-10 lg:py-10">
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

        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mb-8 overflow-hidden rounded-[28px] border border-white/70 bg-white/45 px-6 py-8 shadow-[0_20px_60px_rgba(62,79,38,0.08)] backdrop-blur-xl sm:px-9 sm:py-10"
        >
          <div className="relative z-10 max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#617A38]/10 bg-[#E8EBD9]/80 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#617A38]">
              <Sparkles size={13} />
              Library Collection
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-[#304A28] sm:text-4xl lg:text-5xl">
              Add a New Book
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-7 text-[#27301D]/55 sm:text-base">
              Give your library another story to remember. Add the details,
              choose a cover, and keep your collection beautifully organized.
            </p>
          </div>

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
            <div className="flex h-full flex-col justify-between rounded-lg border border-white/10 bg-[#496335] p-3 text-white">
              <BookOpen size={20} />
              <div>
                <p className="text-[10px] uppercase tracking-[0.15em] text-white/60">
                  New
                </p>
                <p className="mt-1 text-xs font-semibold leading-4">
                  Add a story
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
              Collection
            </p>
            <p className="mt-2 text-sm font-semibold text-[#304A28]">
              One more title
            </p>
            <div className="mt-3 h-1.5 w-16 rounded-full bg-[#D5DEC0]" />
          </motion.div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-20 overflow-hidden opacity-70"
          >
            <motion.svg
              viewBox="0 0 2880 120"
              preserveAspectRatio="none"
              initial={{ x: "0%" }}
              animate={{ x: "-50%" }}
              transition={{
                duration: 18,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute bottom-0 left-0 h-2/3 w-[200%]"
            >
              <path
                fill="#7ead5a"
                d="M0 60 C180 10 540 110 720 60 C900 10 1260 110 1440 60 C1620 10 1980 110 2160 60 C2340 10 2700 110 2880 60 V120 H0 Z"
              />
            </motion.svg>

            <motion.svg
              viewBox="0 0 2880 120"
              preserveAspectRatio="none"
              initial={{ x: "-50%" }}
              animate={{ x: "0%" }}
              transition={{
                duration: 13,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute bottom-0 left-0 h-1/2 w-[200%] opacity-70"
            >
              <path
                fill="#678054"
                d="M0 60 C180 10 540 110 720 60 C900 10 1260 110 1440 60 C1620 10 1980 110 2160 60 C2340 10 2700 110 2880 60 V120 H0 Z"
              />
            </motion.svg>
          </div>
        </motion.section>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
          className="rounded-[28px] border border-white/80 bg-white/65 p-6 shadow-[0_20px_60px_rgba(62,79,38,0.10)] backdrop-blur-xl sm:p-8 lg:p-10"
        >
          <form onSubmit={handleSubmit}>
            <div className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#718B50]">
                Book Details
              </p>

              <h2 className="mt-2 text-2xl font-semibold text-[#304A28]">
                Basic Information
              </h2>

              <p className="mt-1 text-sm text-[#27301D]/50">
                Enter the details of the book you want to add.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div className="md:col-span-2">
                <label className={labelClass}>Book Title</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. The Great Gatsby"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Author</label>
                <input
                  type="text"
                  name="author"
                  value={formData.author}
                  onChange={handleChange}
                  placeholder="e.g. F. Scott Fitzgerald"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Category</label>
                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  placeholder="e.g. Fiction"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>ISBN</label>
                <input
                  type="text"
                  name="isbn"
                  value={formData.isbn}
                  onChange={handleChange}
                  placeholder="e.g. 9780743273565"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Publication Year</label>
                <input
                  type="number"
                  name="publishedYear"
                  value={formData.publishedYear}
                  onChange={handleChange}
                  placeholder="e.g. 1925"
                  min="1000"
                  max="2100"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Quantity</label>
                <input
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  placeholder="e.g. 5"
                  min="1"
                  required
                  className={inputClass}
                />

                <p className="mt-1.5 text-xs text-[#27301D]/45">
                  All copies will initially be available.
                </p>
              </div>

              <div className="md:col-span-2">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label className={labelClass}>
                    <span className="flex items-center gap-2">
                      <ImageIcon size={17} />
                      Book Cover
                    </span>
                  </label>

                  {formData.coverImage && (
                    <button
                      type="button"
                      onClick={removeCoverImage}
                      className="flex items-center gap-1 text-xs font-medium text-[#718B50] transition hover:text-[#304A28]"
                    >
                      <X size={14} />
                      Remove
                    </button>
                  )}
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                  <div className="rounded-2xl border border-[#DCE3C8] bg-[#F8F9F4]/80 p-4">
                    <div className="mb-3 flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E8EBD9] text-[#496335]">
                        <Link2 size={16} />
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-[#3E4F26]">
                          Use Image URL
                        </p>
                        <p className="text-[11px] text-[#27301D]/45">
                          Paste a direct image link
                        </p>
                      </div>
                    </div>

                    <input
                      type="url"
                      name="coverImage"
                      value={
                        formData.coverImage.startsWith("data:")
                          ? ""
                          : formData.coverImage
                      }
                      onChange={handleChange}
                      placeholder="https://example.com/book-cover.jpg"
                      className={inputClass}
                    />
                  </div>

                  <div className="rounded-2xl border border-[#DCE3C8] bg-[#F8F9F4]/80 p-4">
                    <div className="mb-3 flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E8EBD9] text-[#496335]">
                        <Upload size={16} />
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-[#3E4F26]">
                          Upload Photo
                        </p>
                        <p className="text-[11px] text-[#27301D]/45">
                          Use a downloaded cover from your computer
                        </p>
                      </div>
                    </div>

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />

                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#AFC09A] bg-white px-4 py-3 text-sm font-semibold text-[#496335] transition hover:border-[#617A38] hover:bg-[#F5F3EE]"
                    >
                      <Upload size={17} />
                      Choose Cover Image
                    </button>

                    <p className="mt-2 text-center text-[11px] text-[#27301D]/40">
                      JPG, PNG or WEBP · Max 5MB
                    </p>
                  </div>
                </div>

                {uploadError && (
                  <p className="mt-3 text-sm text-red-600">
                    {uploadError}
                  </p>
                )}

                <p className="mt-3 text-xs text-[#27301D]/50">
                  You can use either a URL or upload a downloaded image.
                </p>

                {formData.coverImage.trim() && (
                  <div className="mt-5 overflow-hidden rounded-2xl border border-[#DCE3C8] bg-[#F8F9F4] p-4">
                    {!imageError ? (
                      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                        <img
                          src={formData.coverImage}
                          alt="Book cover preview"
                          onError={() => setImageError(true)}
                          className="h-48 w-36 rounded-xl border border-[#DCE3C8] object-cover shadow-lg"
                        />

                        <div>
                          <p className="font-semibold text-[#3E4F26]">
                            Cover Preview
                          </p>

                          <p className="mt-1 max-w-md text-sm leading-6 text-[#27301D]/50">
                            This cover will be saved with your book and shown
                            on the Books page.
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="py-2">
                        <p className="text-sm font-medium text-red-600">
                          Image load nahi hui.
                        </p>

                        <p className="mt-1 text-xs text-[#27301D]/50">
                          Direct image URL check karo ya downloaded image
                          upload kar do.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Book PDF */}
              <div className="md:col-span-2">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label className={labelClass}>
                    <span className="flex items-center gap-2">
                      <FileText size={17} />
                      Book PDF
                      <span className="font-normal text-[#27301D]/40">
                        (Optional)
                      </span>
                    </span>
                  </label>

                  {formData.bookPdf && (
                    <button
                      type="button"
                      onClick={removePdf}
                      className="flex items-center gap-1 text-xs font-medium text-[#718B50] transition hover:text-[#304A28]"
                    >
                      <X size={14} />
                      Remove
                    </button>
                  )}
                </div>

                <div className="rounded-2xl border border-[#DCE3C8] bg-[#F8F9F4]/80 p-5">
                  <input
                    ref={pdfInputRef}
                    type="file"
                    accept="application/pdf,.pdf"
                    onChange={handlePdfUpload}
                    className="hidden"
                  />

                  <button
                    type="button"
                    onClick={() => pdfInputRef.current?.click()}
                    disabled={pdfUploading}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#AFC09A] bg-white px-4 py-4 text-sm font-semibold text-[#496335] transition hover:border-[#617A38] hover:bg-[#F5F3EE] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <FileText size={18} />
                    {pdfUploading
                      ? "Uploading PDF..."
                      : formData.bookPdf
                        ? "Replace Book PDF"
                        : "Choose Book PDF"}
                  </button>

                  {pdfName && formData.bookPdf && (
                    <div className="mt-4 flex items-center gap-3 rounded-xl bg-[#E8EBD9] px-4 py-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#496335]">
                        <FileText size={17} />
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#3E4F26]">
                          {pdfName}
                        </p>
                        <p className="text-[11px] text-[#718B50]">
                          Ready for online reading
                        </p>
                      </div>
                    </div>
                  )}

                  <p className="mt-2 text-center text-[11px] text-[#27301D]/40">
                    PDF only · Max 20MB · Optional
                  </p>

                  <p className="mt-2 text-center text-xs text-[#27301D]/45">
                    Add the actual book PDF if you want readers to read this
                    book online.
                  </p>
                </div>
              </div>

              <div className="md:col-span-2">
                <label className={labelClass}>
                  Description
                  <span className="ml-1 font-normal text-[#27301D]/40">
                    (Optional)
                  </span>
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Write a short description about the book..."
                  rows={4}
                  className={`${inputClass} resize-none`}
                />
              </div>
            </div>

            <div className="my-8 h-px bg-[#DCE3C8]" />

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => router.push("/books")}
                className="rounded-2xl border border-[#DCE3C8] bg-white/60 px-6 py-3 text-sm font-semibold text-[#3E4F26] transition hover:bg-[#EEF0E4]"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={loading || pdfUploading}
                className="flex items-center justify-center gap-2 rounded-2xl bg-[#617A38] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#4F662E] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Save size={18} />
                {loading ? "Saving..." : "Save Book"}
              </button>
            </div>
          </form>
        </motion.div>
      </main>
    </div>
  );
}