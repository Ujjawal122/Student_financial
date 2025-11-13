import { NextResponse } from "next/server";
import { connectDB } from "@/lib/dbConnect";
import goal from "../../../../models/goal";

export async function GET() {
  try {
    await connectDB();
    const goals = await goal.find();
    return NextResponse.json(goals);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch goals" }, { status: 500 });
  }
}


export async function POST(req: Request) {
  try {
    await connectDB();
    const data = await req.json();
    const newGoal = await goal.create(data);
    return NextResponse.json(newGoal, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create goal" }, { status: 500 });
  }
}


export async function PATCH(req: Request) {
  try {
    await connectDB();
    const { id, savedAmount } = await req.json();
    const updatedGoal = await goal.findByIdAndUpdate(id, { savedAmount }, { new: true });
    return NextResponse.json(updatedGoal);
  } catch (error) {
    return NextResponse.json({ error: "Failed to update goal" }, { status: 500 });
  }
}
