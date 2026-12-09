import express from "express";
import { createUser, getUsers } from "../controllers/users.controller.js";
import { upload } from "../config/multerConfig.js";

const router = express.Router();


router.get("/", getUsers);
router.post("/",upload.fields([{name:"avatar",maxCount:1},{name:"cover_image",maxCount:1}]),createUser);
// router.patch("/:id");

export default router;