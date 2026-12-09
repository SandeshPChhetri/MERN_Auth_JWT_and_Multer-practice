import {Comment} from "../models/comments.model.js";

const getComments = async(req,res,next)=>{
    try{
        const comments = await Comment.find();
        if(!comments || comments.length === 0){
            return res.status(404).json({
                success:false,
                message:"no comments found"
            });
        }
        res.status(200).json({
            success:true,
            data: comments
        })
    }catch(err){
        next(err);
    }
}

const createComment = async(req,res,next)=>{
    try{
        const {user,post,rawText=""} = req.body;
        const text = rawText.trim();
        if(!user || !post){
            return res.status(400).json({
                success:false,
                message:"missing userid or postid"
            })
        }
        let image = req.file? `storage/uploads/${req.file.filename}` : "";
        if(text === "" && image === ""){
            return res.status(400).json({
                success:false,
                message:"comment cant be empty"
            })
        }
        const comment = await Comment.create({
            user,post,text,image
        });
        res.status(201).json({
            success:true,
            data: comment
        })
    }catch(err){
        console.log("error in creating comment:",err);
        next(err);
    }
}

export {getComments,createComment};