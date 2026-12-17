import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    author: {
      type: String,
      required: true,
      trim: true,
    },

    isbn: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    quantity: {
      type: Number,
      required: true,
      min: 1,
    },

    availableQuantity: {
      type: Number,
      required: true,
      min: 0,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },

    coverImage: {
      type: String,
      default: "",
      trim: true,
    },

    bookPdf: {
      type: String,
      default: "",
      trim: true,
    },

    publishedYear: {
      type: Number,
      default: null,
    },

    status: {
      type: String,
      enum: ["Available", "Out of Stock"],
      default: "Available",
    },

    openLibraryKey: {
      type: String,
      default: "",
      trim: true,
    },

    archiveId: {
      type: String,
      default: "",
      trim: true,
    },

    readUrl: {
      type: String,
      default: "",
      trim: true,
    },

    isReadable: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const Book =
  mongoose.models.Book || mongoose.model("Book", bookSchema);

export default Book;