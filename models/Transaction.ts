import mongoose from "mongoose";

const TransactionSchema=new mongoose.Schema({
    type:{
        type:String,
        enum:["income","expense"],
        required:true
    },
    category:{
        type:String,
        required:true
    },
    amount:{
        type:String,
        required:true
    },
    date:{
        type:Date,
        default:Date.now
    },
    note:String,
})
export default mongoose.models.transaction||mongoose.model("transaction",TransactionSchema);