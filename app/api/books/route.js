import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Book from "@/models/Book";

export async function GET() {
  try {
    await connectDB();

    const books = await Book.find().sort({ createdAt: -1 });

    return NextResponse.json(books);
  } catch (error) {
    console.error("Books GET Error:", error);

    return NextResponse.json(
      { message: "Failed to fetch books" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    await connectDB();

    const body = await request.json();

    const book = await Book.create({
      ...body,
      availableQuantity:
        body.availableQuantity ?? body.quantity,
    });

    return NextResponse.json(book, { status: 201 });
  } catch (error) {
    console.error("Books POST Error:", error);

    return NextResponse.json(
      {
        message: error.code === 11000
          ? "ISBN already exists"
          : "Failed to create book",
      },
      { status: error.code === 11000 ? 400 : 500 }
    );
  }
}