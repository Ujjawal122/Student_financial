import { connectDB } from "@/lib/dbConnect";
import {NextRequest,NextResponse} from "next/server"
import UserModel from "../../../../models/UserModel";
import { generateVerificationCode } from "../../../../helpers/generateCode";
import { sendVerificationEmail } from "@/lib/mailer";


export async function POST(request:NextRequest){
    try {
        await connectDB();
        const {username,email,password}=await request.json();
        const exitingUser=await UserModel.findOne({email})
        if(exitingUser){
            return NextResponse.json({error:"User already exists"})
        }
        const verifyCode=generateVerificationCode()
        const verifyCodeExpiry=new Date(Date.now() + 15 *60*1000)
        const newUser=new UserModel({
            username,
            email,
            password,
            verifyCode,
            verifyCodeExpiry,
            isVerified:false
        }) 
        await newUser.save();
        await sendVerificationEmail(email,username,verifyCode)
        return NextResponse.json(
            {
        message: "User registered successfully. Please verify your email.",
        userId: newUser._id,
      },
      { status: 201 }
        )

    } catch (error:any) {
        console.error("Signup error:", error);
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
    }
}