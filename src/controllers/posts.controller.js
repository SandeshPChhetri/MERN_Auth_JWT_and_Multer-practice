import { Post } from "../models/posts.model.js";
import { User } from "../models/users.model.js";
import mongoose from "mongoose";

const getPosts = async(req,res,next)=>{
    try{
        const posts = await Post.find();
        if(!posts){
            return res.status(404).json({
                success: false,
                message: "no posts found"
            })
        }
        res.status(200).json({
            success: true,
            data: posts
        })
    }catch(err){
        next(err);
    }
}

const createPost = async(req,res,next)=>{
    try{
        const {user,content=""} =req.body;
        if(!user){
            return res.status(400).json({
                success: false,
                message:"missing user id"
            })
        }
        if(!mongoose.Types.ObjectId.isValid(user)){
            return res.status(400).json({
                success:false,
                message:"invalid user id"
            })
        }
        const userExist = await User.findById(user);
        if(!userExist){
            return res.status(404).json({
                success:false,
                message:"user not found"
            })
        }
        let images = [];
        if(req.files && req.files.length>0){
            console.log("files:",req.files);
            images = req.files.map((file)=> `storage/uploads/${file.filename}`);
        }
        
        const post = await Post.create({
            user,content,images
        }) 
        res.status(201).json({
            success:true,
            data: post
        })
    }catch(err){
        console.log("error in create post:",err);
        next(err);
    }
}

export {getPosts,createPost};