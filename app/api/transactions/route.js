import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Transaction from "@/models/Transaction";
import Book from "@/models/Book";
import Member from "@/models/Member";

// GET - Get all transactions
export async function GET() {
  try {
    await connectDB();

    const transactions = await Transaction.find()
      .populate("book")
      .populate("member")
      .sort({ createdAt: -1 });

    return NextResponse.json(transactions);
  } catch (error) {
    return NextResponse.json(
      {
        message: "Failed to fetch transactions",
        error: error.message,
      },
      { status: 500 }
    );
  }
}

// POST - Issue a book
export async function POST(request) {
  try {
    await connectDB();

    const body = await request.json();

    const { book, member, dueDate, notes } = body;

    if (!book || !member || !dueDate) {
      return NextResponse.json(
        {
          message: "Book, member and due date are required",
        },
        { status: 400 }
      );
    }

    const selectedBook = await Book.findById(book);

    if (!selectedBook) {
      return NextResponse.json(
        { message: "Book not found" },
        { status: 404 }
      );
    }

    if (selectedBook.availableQuantity <= 0) {
      return NextResponse.json(
        { message: "Book is currently unavailable" },
        { status: 400 }
      );
    }

    const selectedMember = await Member.findById(member);

    if (!selectedMember) {
      return NextResponse.json(
        { message: "Member not found" },
        { status: 404 }
      );
    }

    if (selectedMember.status !== "Active") {
      return NextResponse.json(
        { message: "Member is inactive" },
        { status: 400 }
      );
    }

    const transaction = await Transaction.create({
      book,
      member,
      dueDate,
      notes: notes || "",
      status: "Issued",
    });

    selectedBook.availableQuantity -= 1;

    if (selectedBook.availableQuantity === 0) {
      selectedBook.status = "Out of Stock";
    }

    await selectedBook.save();

    const populatedTransaction = await Transaction.findById(
      transaction._id
    )
      .populate("book")
      .populate("member");

    return NextResponse.json(populatedTransaction, {
      status: 201,
    });
  } catch (error) {
    return NextResponse.json(
      {
        message: "Failed to issue book",
        error: error.message,
      },
      { status: 500 }
    );
  }
}

// PUT - Return a book
export async function PUT(request) {
  try {
    await connectDB();

    const body = await request.json();

    const { transactionId } = body;

    if (!transactionId) {
      return NextResponse.json(
        { message: "Transaction ID is required" },
        { status: 400 }
      );
    }

    const transaction = await Transaction.findById(transactionId);

    if (!transaction) {
      return NextResponse.json(
        { message: "Transaction not found" },
        { status: 404 }
      );
    }

    if (transaction.status === "Returned") {
      return NextResponse.json(
        { message: "Book has already been returned" },
        { status: 400 }
      );
    }

    transaction.returnDate = new Date();
    transaction.status = "Returned";

    await transaction.save();

    const book = await Book.findById(transaction.book);

    if (book) {
      book.availableQuantity += 1;

      if (book.availableQuantity > 0) {
        book.status = "Available";
      }

      await book.save();
    }

    const updatedTransaction = await Transaction.findById(
      transaction._id
    )
      .populate("book")
      .populate("member");

    return NextResponse.json(updatedTransaction);
  } catch (error) {
    return NextResponse.json(
      {
        message: "Failed to return book",
        error: error.message,
      },
      { status: 500 }
    );
  }
}

// DELETE - Delete a transaction
export async function DELETE(request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { message: "Transaction ID is required" },
        { status: 400 }
      );
    }

    const transaction = await Transaction.findById(id);

    if (!transaction) {
      return NextResponse.json(
        { message: "Transaction not found" },
        { status: 404 }
      );
    }

    await Transaction.findByIdAndDelete(id);

    return NextResponse.json({
      message: "Transaction deleted successfully",
    });
  } catch (error) {
    return NextResponse.json(
      {
        message: "Failed to delete transaction",
        error: error.message,
      },
      { status: 500 }
    );
  }
}