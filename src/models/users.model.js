import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
        trim:true
    },
    email:{
        type: String,
        required: true,
        unique: true,
        trim:true,
        lowercase: true
    },
    password:{
        type: String,
        required: true,
        minlenght: 8,
        trim: true,
        select: false
    },
    avatar:{
        type:String,
        default:"/images/default-avatar.png"
    },
    cover_image:{
        type:String
    },
    bio:{
        type:String,
        maxLength: 150
    }
},{
    timestamps:true
});

const User =  mongoose.model("User",UserSchema);

export {User};