import mongoose from "mongoose";


const connectDB = async ()=>{


    try{
        console.log("connecting..")
        const conn = await mongoose.connect(process.env.MONGO_URI,{
        serverSelectionTimeoutMS: 30000, // 30 sec
        socketTimeoutMS: 45000,          // 45 sec
  });
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    }catch(err){
        console.error(`Error: ${err.message}`);
        process.exit(1);
    }
};

export default connectDB;