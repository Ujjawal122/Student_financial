import mongoose from "mongoose";

const WalletSchema=new mongoose.Schema({
    totalAmount:{
        type:Number,
        required:true
    },
    expenses:[
        {
            amount:{type:Number,required:true},
            date:{type:Date,required:true},
            note:String
        }
    ]
})

export default mongoose.models.Wallet || mongoose.model("Wallet",WalletSchema)