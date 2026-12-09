import express from "express";
import { createPost, getPosts } from "../controllers/posts.controller.js";
import {upload} from "../config/multerConfig.js";

const router = express.Router();

router.get("/",getPosts);
router.post("/",upload.array("images",1),createPost);

export default router;