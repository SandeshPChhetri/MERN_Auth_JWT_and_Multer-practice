import { upload } from "../config/multerConfig.js";

const createCommentMiddleware = (req,res,next)=>{
    upload.single("image")(req,res,(err)=>{
        if(err){
            return next(err);
        }
        next();
    })
}

export {createCommentMiddleware};