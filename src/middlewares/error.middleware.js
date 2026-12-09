import multer from "multer";
import fs from "fs/promises";

const errorHandler = async(err,req,res,next)=>{
    console.error(err);
    try{
        if(req.file){
            await fs.unlink(req.file.path);
        }
        if(req.files && Array.isArray(req.files)){
            for(const file of req.files){
                await fs.unlink(file.path);
            }
        }
        if(req.files && !Array.isArray(req.files)){
            for(const fileArr of Object.values(req.files)){
                for(const file of fileArr){
                    await fs.unlink(file.path);
                }
            }
        }
    }catch(e){
        console.error("failed to delete the uploaded file:",e);
    }

    if(err instanceof multer.MulterError){
        switch(err.code){
            case "LIMIT_FILE_SIZE":
                return res.status(400).json({
                    success:false,
                    message:"file is too large"
                });
            case "LIMIT_UNEXPECTED_FILE":
                return res.status(400).json({
                    success:false,
                    message:"unexpected file"
                });
            case "LIMIT_FIELD_COUNT":
                return res.status(400).json({
                    success:false,
                    message:"too many files"
                })
            default:
                return res.status(400).json({
                    success:false,
                    message:"error uploading file"
                })
        }
    }

    if(err.status && err.message){
        return res.status(err.status).json({
            success:false,
            message:err.message
        })
    }
    res.status(500).json({
        success:false,
        message:"Internal server error"
    })
}

export {errorHandler};