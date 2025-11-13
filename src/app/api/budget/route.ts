import { NextResponse } from "next/server";
import { connectDB } from "@/lib/dbConnect";
import budget from "../../../../models/budget";


export async function GET() {
  try {
    await connectDB();
    const budgets = await budget.find();
    return NextResponse.json(budgets);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch budgets" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const data = await req.json();
    const newBudget = await budget.create(data);
    return NextResponse.json(newBudget, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create budget" }, { status: 500 });
  }
}
