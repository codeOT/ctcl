import connectDB from "@lib/config/db";
import userModel from "@lib/models/userModel";
import { NextResponse } from "next/server";

export async function POST(request) {
  const body = await request.json();
  const { email } = body;

  try {
    await connectDB();
    let user = null;

    if (email) {
      user = await userModel
        .findOne({ "personal_info.email": email })
        .select(
          "-personal_info.password -updatedAt -blogs -__v -account_info.default_pass -account_info.email_validation_status -account_info.type "
        );
    } else {
      // Temporary no-auth mode fallback: read stats from first admin account.
      user = await userModel
        .findOne({ "account_info.type": "admin" })
        .select(
          "-personal_info.password -updatedAt -blogs -__v -account_info.default_pass -account_info.email_validation_status -account_info.type "
        );
    }

    if (!user) {
      return NextResponse.json(
        {
          success: true,
          message: "No user data found, returning defaults",
          data: {
            total_posts: 0,
            total_reads: 0,
            total_drafts: 0,
            total_images: 0,
          },
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "User data retrieved",
        data: user.account_info,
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
