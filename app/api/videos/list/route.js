import connectDB from "@lib/config/db";
import videoModel from "@lib/models/videoModel";
import { NextResponse } from "next/server";

export async function POST(request) {
  const body = await request.json();
  let { query, page = 1, max = 12 } = body;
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
    const videos = await videoModel
      .find(findQuery)
      .populate(
        "author",
        "personal_info.first_name personal_info.last_name personal_info.profile_img -_id"
      )
      .sort({ publishedAt: -1 })
      .skip((page - 1) * max)
      .limit(max);

    return NextResponse.json({
      success: true,
      message: "Videos retrieved successfully",
      data: videos,
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong somewhere",
        data: [],
      },
      { status: 500 }
    );
  }
}
