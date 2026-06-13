import mongoose from "mongoose";
import connectDB from "d:/learningbackend/backend_practice/project01/src/db";


const connectionDB = async () => {
    try {
        
        await mongoose.connect(process.env.MONGO_URI);
        console.log("✅ mongoDB connected");

    } catch (error) {
        console.error("❌ mongoDB connection failed");
    }


}

export default connectDB