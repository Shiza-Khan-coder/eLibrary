import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Book from "@/models/Book";

export async function GET(request, { params }) {
  try {
    await connectDB();

    const { id } = await params;

    const book = await Book.findById(id);

    if (!book) {
      return NextResponse.json(
        { message: "Book not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(book, { status: 200 });
  } catch (error) {
    console.error("Books GET Error:", error);

    return NextResponse.json(
      {
        message: "Failed to fetch book",
        error: error.message,
      },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  try {
    await connectDB();

    const { id } = await params;
    const body = await request.json();

    const book = await Book.findByIdAndUpdate(
      id,
      body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!book) {
      return NextResponse.json(
        { message: "Book not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(book, { status: 200 });
  } catch (error) {
    console.error("Books PUT Error:", error);

    return NextResponse.json(
      {
        message: "Failed to update book",
        error: error.message,
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    await connectDB();

    const { id } = await params;

    const book = await Book.findByIdAndDelete(id);

    if (!book) {
      return NextResponse.json(
        { message: "Book not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: "Book deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Books DELETE Error:", error);

    return NextResponse.json(
      {
        message: "Failed to delete book",
        error: error.message,
      },
      { status: 500 }
    );
  }
}