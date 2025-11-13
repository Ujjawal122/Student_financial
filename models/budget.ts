import mongoose from "mongoose";

const BudgetSchema=new mongoose.Schema({
    month:{
        type:String,
        required:true
    },
    limit:{
        type:Number,
        required:true
    },
    spent:{
        type:Number,
        default:0
    }
})


export default mongoose.models.Budget||mongoose.model("Budget",BudgetSchema)