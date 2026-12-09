import dotenv from "dotenv";

dotenv.config();

const envConfigs = {
    port: process.env.PORT,
    nodeEnv: process.env.NODE_ENV,
    mongooseURI: process.env.MONGODB_URI,
    accessSecret: process.env.ACCESS_SECRET,
    accessExpires: process.env.ACCESS_EXPIRES,
    refreshSecret: process.env.REFRESH_SECRET,
    refreshExpires: process.env.REFRESH_EXPIRES,
    refreshCookie: process.env.REFRESH_COOKIE,
    clientURL: process.env.CLIENT_URL
}

export {
    envConfigs
}