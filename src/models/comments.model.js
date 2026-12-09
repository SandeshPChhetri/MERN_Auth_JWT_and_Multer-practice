import mongoose from "mongoose";

const CommentSchema = new mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    post:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"Post",
        required: true
    },
    text:{
        type:String,
        maxlength:1000,
        trim: true
    },
    image: {
        type:String
    }
},{
    timestamps: true
});

const Comment = mongoose.model("Comment",CommentSchema);

export {Comment};