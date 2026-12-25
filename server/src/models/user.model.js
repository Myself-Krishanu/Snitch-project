import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
      type:String,
      required:true,
      minLength:[3,"minimum 3 character required"]  
    },
    email:{
        type:String,
        required:true,
        unique:true,
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email address"]
    },
    passwordHash:{
        type:String,
        required:true
    },
    refreshToken:{
        type:String,
        default:null
    },
    role:{
        type:String,
        default:"user",
        enum:["user","seller"]
    }
})

const userModel = mongoose.model("users",userSchema)
export default userModel