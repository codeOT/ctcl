import connectDB from "@lib/config/db";
import videoModel from "@lib/models/videoModel";
import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

export async function POST(request) {
  const user = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  if (!user) {
    return NextResponse.json(
      { success: false, message: "Access Denied" },
      { status: 401 }
    );
  }

  const body = await request.json();
  const { title, url, thumbnail = "", caption = "" } = body;

  if (!title?.trim() || !url?.trim()) {
    return NextResponse.json(
      {
        success: false,
        message: "Title and video URL are required",
      },
      { status: 400 }
    );
  }

  try {
    await connectDB();

    const video = await videoModel.create({
      title: title.trim(),
      url: url.trim(),
      thumbnail: thumbnail.trim(),
      caption: caption.trim(),
      author: user.user_id,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Video added",
        data: video,
      },
      { status: 200 }
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong somewhere",
      },
      { status: 500 }
    );
  }
}
