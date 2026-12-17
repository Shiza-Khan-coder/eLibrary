import { NextResponse } from "next/server";
import { mkdir, writeFile } from "fs/promises";
import path from "path";

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file) {
      return NextResponse.json(
        { message: "No PDF file selected." },
        { status: 400 }
      );
    }

    if (file.type !== "application/pdf") {
      return NextResponse.json(
        { message: "Only PDF files are allowed." },
        { status: 400 }
      );
    }

    if (file.size > 20 * 1024 * 1024) {
      return NextResponse.json(
        { message: "PDF should be smaller than 20MB." },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const uploadDirectory = path.join(
      process.cwd(),
      "public",
      "uploads",
      "books"
    );

    await mkdir(uploadDirectory, { recursive: true });

    const safeName = file.name
      .replace(/[^a-zA-Z0-9.-]/g, "-")
      .replace(/-+/g, "-");

    const fileName = `${Date.now()}-${safeName}`;

    const filePath = path.join(uploadDirectory, fileName);

    await writeFile(filePath, buffer);

    return NextResponse.json({
      message: "PDF uploaded successfully.",
      url: `/uploads/books/${fileName}`,
    });
  } catch (error) {
    console.error("PDF Upload Error:", error);

    return NextResponse.json(
      { message: "Failed to upload PDF." },
      { status: 500 }
    );
  }
}