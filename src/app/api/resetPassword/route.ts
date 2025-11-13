import { NextResponse, NextRequest } from "next/server";
import UserModel from "../../../../models/UserModel";
import { connectDB } from "@/lib/dbConnect";
import jwt from "jsonwebtoken";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const { token, newPassword } = await req.json();
    const decoded = jwt.verify(token, process.env.JWT_KEY!) as { userId: string };

 
    const user = await UserModel.findOne({
      _id: decoded.userId,
      resetPasswordToken: token,
      resetPasswordExpiry: { $gt: Date.now() },
    });

    if (!user) {
      return NextResponse.json(
        { error: "Invalid or expired token" },
        { status: 400 }
      );
    }

    
    user.password = newPassword;
    user.resetPasswordToken = null;
    user.resetPasswordExpiry = null;

    await user.save();

    return NextResponse.json(
      { message: "Password reset successful" },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Password reset error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
