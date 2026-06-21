import mongoose from "mongoose";



const connectionDB = async () => {
    try {
        
        await mongoose.connect(process.env.MONGO_URI);
        console.log("✅ mongoDB connected");

    } catch (error) {
        console.error("❌ mongoDB connection failed");
    }


}

export default connectionDB