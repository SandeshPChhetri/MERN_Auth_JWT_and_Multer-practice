import express from "express";
import { loginUser, refreshAccessToken, registerUser } from "../controllers/auth.controllers.js";
import {upload} from "../config/multerConfig.js";
import { authenticate } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/register",upload.fields([
    {name:"avatar",maxCount:1},
    {name:"cover_image", maxCount:1}
]),registerUser);

router.post("/login",loginUser);

router.post("/refresh",refreshAccessToken);

router.get("/me", authenticate ,(req,res)=>{
    res.status(200).json({
        success: true,
        message: "this is authenticated route."
    })
})

export default router;