import app from "./app.js";
import { envConfigs } from "./config/envConfig.js";
import {connectDB} from "./config/db.js";




const startServer = async()=>{
    try{
    const PORT = envConfigs.port || 3000;
    await connectDB();
    app.listen(PORT,()=> console.log(`listening to port ${PORT}`));       
    } catch(err){
        console.error("something went wrong while starting the server",err);
        process.exit(1);
    }

}

startServer();