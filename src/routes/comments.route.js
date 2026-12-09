import express from "express";
import { createComment, getComments } from "../controllers/comments.controller.js";
import { createCommentMiddleware } from "../middlewares/comments.middleware.js";

const router = express.Router();

router.get("/",getComments);
// router.post("/",upload.single("image"),createComment);
router.post("/",createCommentMiddleware,createComment);


export default router;