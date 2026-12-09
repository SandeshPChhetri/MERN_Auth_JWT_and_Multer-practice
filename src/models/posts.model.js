import mongoose from "mongoose";

const PostSchema = new mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    content: {
        type: String,
        trim: true,
        maxLength: 5000
    },
    images:{
        type: [String],
        default:[]
    }
},{
    timestamps: true
});

const Post = mongoose.model("Post",PostSchema);

export {Post};