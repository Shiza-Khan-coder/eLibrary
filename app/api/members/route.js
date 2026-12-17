import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Member from "@/models/Member";

export async function GET() {
  try {
    await connectDB();

    const members = await Member.find().sort({ createdAt: -1 });

    return NextResponse.json(members);
  } catch (error) {
    console.error("Members GET Error:", error);

    return NextResponse.json(
      {
        message: "Failed to fetch members",
        error: error.message,
      },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    await connectDB();

    const body = await request.json();

    console.log("MEMBER BODY:", body);

    const member = await Member.create(body);

    return NextResponse.json(member, { status: 201 });
  } catch (error) {
    console.error("Members POST Error:", error);

    return NextResponse.json(
      {
        message: "Failed to create member",
        error: error.message,
      },
      { status: 500 }
    );
  }
}