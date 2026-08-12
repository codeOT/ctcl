import connectDB from "@lib/config/db";
import videoModel from "@lib/models/videoModel";
import { NextResponse } from "next/server";

export async function POST(request) {
  const body = await request.json();
  let { query } = body;
  let findQuery = {};

  if (query) {
    findQuery = {
      $or: [
        { title: new RegExp(query, "i") },
        { caption: new RegExp(query, "i") },
      ],
    };
  }

  try {
    await connectDB();
    const count = await videoModel.countDocuments(findQuery);

    return NextResponse.json({
      success: true,
      message: "Videos counted successfully",
      totalDocs: count,
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong somewhere",
        totalDocs: 0,
      },
      { status: 500 }
    );
  }
}
