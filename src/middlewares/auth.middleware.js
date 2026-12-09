import jwt from "jsonwebtoken";
import { envConfigs } from "../config/envConfig.js";

const authenticate = (req,res,next)=>{
    try{
    const authHeader = req.headers.authorization;
    if(!authHeader || !authHeader.startsWith("Bearer ")){
        return res.status(403).json({
            success:false,
            message:"user is unauthorized."
        })
    }
    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token,envConfigs.accessSecret,{
        algorithms:["HS256"]
    });
    if(typeof decoded === "string" || !decoded.sub || decoded.tokenUse !== "access"){
        return res.status(401).json({
            success: false,
            message: "invalid token! user is unauthorized."
        })
    }

    req.user = {
        id: decoded.sub
    };
    next();
    }catch(err){
        if(err.name === "TokenExpiredError" || err.name === "JsonWebTokenError" || err.name === "NotBeforeError"){
            return res.status(401).json({
                success: false,
                message: "invalid or expired token"
            })
        }
        next(err);
    }

}

export {authenticate};