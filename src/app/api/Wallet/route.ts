import { NextResponse,NextRequest } from "next/server";
import Wallet from "../../../../models/Wallet";
import { connectDB } from "@/lib/dbConnect";
import { error } from "console";


export async function GET(){
    await connectDB()
    const wallet=await Wallet.findOne();
    return NextResponse.json(wallet||{totalAmount:0,expenses:[]})

}

export async function POST (req:NextRequest) {
    await connectDB()
    const {totalAmount}=await req.json()
    
    let wallet=await Wallet.findOne();
    if(wallet){
        wallet.totalAmount=totalAmount
    }else{
        wallet=new Wallet({totalAmount,expenses:[]})
    }
    await wallet.save()
    return NextResponse.json(wallet);
    
}

export async function PATCH(req:NextRequest){
    await connectDB();
    const {amount,date,note}=await req.json()
    const wallet =await Wallet.findOne()
    if(!wallet){
        return NextResponse.json({error:"Wallet not found"},{status:404})
        
        
    }

    wallet.expenses.push({amount,date,note})
    wallet.totalAmount-=amount
    await wallet.save();
    return NextResponse.json(wallet);

}