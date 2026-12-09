import express from "express";
import { notFound } from "./middlewares/notfound.middleware.js";
import { errorHandler } from "./middlewares/error.middleware.js";
import userRouter from "./routes/users.route.js";
import postRouter from "./routes/posts.route.js";
import commentRouter from "./routes/comments.route.js";
import authRouter from "./routes/auth.route.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import { envConfigs } from "./config/envConfig.js";

const app =  express();

app.use(cors({
    origin: envConfigs.clientURL,
    credentials: true
}))

app.use(express.json());
app.use(express.static("public"));
app.use(cookieParser());

app.use("/api/auth",authRouter);
app.use("/api/users",userRouter);
app.use("/api/posts",postRouter);
app.use("/api/comments",commentRouter);


app.use(notFound);
app.use(errorHandler);

export default app;