import mongoose from "mongoose"
import { config } from "./config.js";

const connectToDB=async()=>{
    const mongoUri=process.env.MONGODB_URI;


    await mongoose.connect(config.MONGO_URI);
    console.log("mongodb is connected");
    
}

export default connectToDB;