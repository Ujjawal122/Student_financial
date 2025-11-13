import mongoose from "mongoose";

const MONGODB_URL=process.env.MONGODB_URL

if(!MONGODB_URL){
    throw new Error("please add mongodb url")

}
let isConnect=false
export const connectDB=async ()=>{
    if(isConnect) return 

    try {
        const db=await mongoose.connect(MONGODB_URL)
        isConnect=!!db.connections[0].readyState
        console.log("Mongodb connected succesfully");
        
    } catch (error) {
        console.log("Mongodb is not connected Successfully");
        throw error;

    }
}