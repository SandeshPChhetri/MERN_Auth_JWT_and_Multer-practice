import bcrypt from "bcrypt";
import crypto from "node:crypto";
import { User } from "../models/users.model.js";
import { RefreshSession } from "../models/refreshSession.model.js";
import jwt from "jsonwebtoken";
import { envConfigs } from "../config/envConfig.js";

const generateAccess = (userid)=>{
    return jwt.sign({ tokenUse: "access" },envConfigs.accessSecret,{
        algorithm: "HS256",
        subject: userid,
        expiresIn: envConfigs.accessExpires
    })
}

const generateRefresh = (userid,sessionid)=>{
    return jwt.sign({tokenUse:"refresh"},envConfigs.refreshSecret,{
        algorithm: "HS256",
        subject: userid,
        jwtid: sessionid,
        expiresIn: envConfigs.refreshExpires
    })
}

const refreshCookieOpts = {
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true,
    secure: envConfigs.nodeEnv === "production",
    sameSite: "lax",
    path: "/api/auth",
    domain: "localhost"
}

const registerUser = async(req,res,next)=>{
    try{
        const {name,email,password,bio=""} = req.body;
        if(!name || !email || !password){
            return res.status(400).json({
                success:false,
                message:"field data are missing"
            });
        }

        const user = await User.findOne({
            email
        });

        if(user){
            return res.json(400).json({
                success:false,
                message:"user already exist"
            })
        }
        
        if(password.length < 8){
            return res.status(400).json({
                success:false,
                message: "password must be atleast 8 characters long"
            })
        }

        const hashedPassword = await bcrypt.hash(password.trim(),12);

        let avatar = undefined;
        let cover_image = undefined;

        if(req.files && req.files.avatar){
            avatar = `storage/uploads/${req.files.avatar[0].filename}`
        }
        if(req.files && req.files.cover_image){
            cover_image = `storage/uploads/${req.files.cover_image[0].filename}`
      
        }

        const newUser = await User.create({
            name, 
            email: email.trim().toLowerCase(),
            password: hashedPassword,
            bio: bio.trim(),
            avatar,
            cover_image
        })

        res.status(200).json({
            success: true,
            message:"successfully created the user.",
        })

    }catch(err){
        next(err);
    }
}

const loginUser = async(req,res,next)=>{
    try{

        const {email,password} = req.body;

        if(!email.trim() || !password || typeof email !== "string" || typeof password !== "string"){
            return res.status(400).json({
                success:false,
                message:"email and password are required"
            })
        };

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        }).select("+password");

        if(!user){
            return res.status(401).json({
                success:false,
                message: "invalid email or password"
            })
        }

        const validUser = await bcrypt.compare(password,user.password);
        if(!validUser){
            return res.status(401).json({
                success:false,
                message: "invalid email or password"
            })
        }

        const accessToken = generateAccess(user._id.toString());

        const sessionid = crypto.randomUUID();

        const refreshToken =  generateRefresh(user._id.toString(),sessionid);
        const decoded = jwt.decode(refreshToken);

        await RefreshSession.create({
            _id: sessionid,
            userId: user._id,
            expiresAt: new Date(decoded.exp * 1000)
        });

        res.cookie(envConfigs.refreshCookie,refreshToken,refreshCookieOpts);

        res.status(200).json({
            success:true,
            accessToken,
            data:{
                name: user.name,
                email: user.email,
                bio: user.bio || "",
                avatar: user.avatar,
                cover_image: user.cover_image || ""
            }
        })

    }catch(err){
        next(err);
    }
}

const refreshAccessToken = async(req,res,next)=>{
    try{
        if(!res.cookies || res.cookies.length === 0){
            return res.status(400).json({
                success:false,
                message:"missing refresh token"
            })
        }
        const refreshToken = res.cookies[envConfigs.refreshCookie];
        if(!refreshToken){
            return res.status(401).json({
                success: false,
                message: "refresh token is missing."
            })
        }
        const decoded = jwt.verify(refreshToken,envConfigs.refreshSecret,{
            algorithms:["HS256"]
        });
        if(typeof decoded === "string" || decoded.tokenUse !== "refresh" || !decoded.sub || !decoded.jti){
            return res.status(401).json({
                success:false,
                message : "invalid refresh token"
            });
        }
        const user = await User.findById(decoded.sub);
        if(!user){
            return res.status(401).json({
                success : false,
                message: "User no longer exists"
            });
        }
        const oldRefreshSession = await RefreshSession.findOneAndUpdate({
            _id:decoded.jti,
            userId: decoded.sub,
            expiresAt : {$gt: new Date()},
            revokedAt: null
        },
        {
            $set:{
                revokedAt: new Date()
            }
        },
        {
            new: false
        }
    );
    if(!oldRefreshSession){
        return res.status(401).json({
            success: false,
            message: "Refresh token revoked or already used"
        });
    }

    const newAccessToken = generateAccess(decoded.sub);

    const sessionid = crypto.randomUUID();

    const newRefreshToken = generateRefresh(decoded.sub,sessionid);

    const newDecoded = jwt.decode(newRefreshToken);

    await RefreshSession({
        _id: sessionid,
        userId: newDecoded.sub,
        expiresAt: new Date(newDecoded.exp * 1000)
    });

    res.cookie(envConfigs.refreshCookie,newRefreshToken,refreshCookieOpts);
    res.status(200).json({
        success: true,
        token: newAccessToken,
        message: "Token refreshed successfully"
    });
    }catch(err){
        if(err.name === "TokenExpiredError" || err.name === "JsonWebTokenError" || err.name === "NotBeforeError"){
            return res.status(401).json({
                success:false,
                message: "Invalid or expired refresh token"
            });
        }
        next(err);
    }
}


export {registerUser,loginUser,refreshAccessToken};