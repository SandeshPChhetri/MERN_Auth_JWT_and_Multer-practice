import multer from "multer";
import crypto from "crypto";
import path from "path";
import fs from "fs";

const uploadDir = path.join(__dirname, "storage/uploads");

if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (req,file,cb)=>{
        cb(null,uploadDir);
    },
    filename:(req,file,cb)=>{
        crypto.randomBytes(12,(err,bytes)=>{
            if(err){
                return cb(err);
            }
            const uniqueName = bytes.toString("hex") + path.extname(file.originalname);
            cb(null,uniqueName);
        })
    }
});

const upload = multer({storage,limits:{files:1,fileSize:100*1024*1024}});
export {upload};