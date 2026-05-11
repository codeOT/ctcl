import connectDB from "@lib/config/db";
import employeeModel from "@lib/models/employeeModel";
import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

export async function POST(request) {
  const user = await getToken({
    req: request,
    secret: process.env.SECRET_ACCESS_KEY,
  });

  if (!user || user.user_type !== "admin") {
    return NextResponse.json(
      { success: false, message: "Access Denied" },
      { status: 401 }
    );
  }

  const body = await request.json();
  const { dept, orderedIds } = body;

  if (!dept || !Array.isArray(orderedIds) || !orderedIds.length) {
    return NextResponse.json(
      { success: false, message: "Invalid reorder payload" },
      { status: 400 }
    );
  }

  try {
    await connectDB();

    await Promise.all(
      orderedIds.map((id, index) =>
        employeeModel.updateOne({ _id: id, dept }, { $set: { order: index } })
      )
    );

    return NextResponse.json(
      { success: true, message: "Employee order updated" },
      { status: 200 }
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { success: false, message: "Something went wrong somewhere" },
      { status: 500 }
    );
  }
}
