import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Member from "@/models/Member";

export async function GET(request, { params }) {
  try {
    await connectDB();

    const { id } = await params;

    const member = await Member.findById(id);

    if (!member) {
      return NextResponse.json(
        { message: "Member not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(member, { status: 200 });
  } catch (error) {
    console.error("GET MEMBER ERROR:", error);

    return NextResponse.json(
      {
        message: "Failed to fetch member",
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

    const updateData = {
      name: body.name,
      email: body.email,
      role: body.role,
      phone: body.phone,
      memberId: body.memberId,
      status: body.status,
    };

    if (body.password && body.password.trim()) {
      updateData.password = body.password;
    }

    const updatedMember = await Member.findByIdAndUpdate(
      id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedMember) {
      return NextResponse.json(
        { message: "Member not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(updatedMember, { status: 200 });
  } catch (error) {
    console.error("PUT MEMBER ERROR:", error);

    return NextResponse.json(
      {
        message: "Failed to update member",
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

    const member = await Member.findByIdAndDelete(id);

    if (!member) {
      return NextResponse.json(
        { message: "Member not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: "Member deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("DELETE MEMBER ERROR:", error);

    return NextResponse.json(
      {
        message: "Failed to delete member",
        error: error.message,
      },
      { status: 500 }
    );
  }
}