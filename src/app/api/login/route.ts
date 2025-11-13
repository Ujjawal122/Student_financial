import { NextRequest,NextResponse } from "next/server";
import UserModel from "../../../../models/UserModel";
import { connectDB } from "@/lib/dbConnect";
import jwt from "jsonwebtoken"

export async function POST(request:NextRequest) {
    try {
        await connectDB()
        const {email,password}=await request.json()
        const user=await UserModel.findOne({email})
        if(!user){
            return NextResponse.json({error:"User is not found"})
        }
        const isMatch=await user.comparePassword(password)
        if(!isMatch)return NextResponse.json({error:"password is wrong"})

        const token=jwt.sign(
            {id:user._id.toString(),email:user.email},
            process.env.JWT_KEY!,
            {expiresIn:"1d"}
        )
        const response = NextResponse.json({ message: "Login successful", role: user.role }, { status: 200 });

    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 24 * 60 * 60,
    });
    return response;
    } catch (error:any) {
            console.error("Login error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}