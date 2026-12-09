import mongoose from "mongoose";
import { envConfigs } from "./envConfig.js";

const connectDB = async()=>{
    try{
        await mongoose.connect(envConfigs.mongooseURI);
        console.log("connected to db successfully");
    }catch(e){
        console.error("failed to connect to the database");
    }
}

export {connectDB};