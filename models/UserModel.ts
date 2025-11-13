import mongoose,{Schema,Document} from "mongoose";
import bcrypt from "bcrypt"

export interface User extends Document{
    username:string,
    email:string,
    password:string,
    verifyCode:string,
    verifyCodeExpiry:Date,
    isVerified:boolean,
    resetPasswordToken?:string,
    resetPasswordExpiry?:number,
    createdAt:Date
}

const UserSchema:Schema<User>=new Schema({
    username:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    verifyCode:{
        type:String,
        required:[false,"Veirfy Code"]
    },
    verifyCodeExpiry:{
        type:Date,
        required:[false,"verify code is required"],
        Date:Date.now
    },
    isVerified:{
            type:Boolean,
            default:false
        },
    resetPasswordToken:{
        type:String,
        default:false
    },
    resetPasswordExpiry:{
        type:Number,
        default:null
    }
    
},{
    timestamps:{createdAt:true,updatedAt:false}
}
)

UserSchema.pre("save",async function(next){
    const user=this as User;
    if(!user.isModified("password"))return next()
    const salt=await bcrypt.genSalt(10)
    user.password=await bcrypt.hash(user.password,salt);
})

UserSchema.methods.comparePassword=async function (candidatePassword:string):Promise<boolean> {
    return bcrypt.compare(candidatePassword,this.password)
    
}

export default mongoose.models.User||mongoose.model<User>("User",UserSchema)