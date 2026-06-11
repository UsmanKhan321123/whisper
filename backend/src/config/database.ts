import mongoose from "mongoose"

export const connectDb = async () => {
    try{
        await mongoose.connect(process.env.MONGO_DB_URL as string)
    }catch(err){
        console.error("Failed to connect to the database", err)
        process.exit(1)
    }
}