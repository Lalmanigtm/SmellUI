import mongoose from "mongoose";

export const connectDb = async () => {
    if (!process.env.MONGODB_URI) {
        throw new Error("Mongodb url is undefined.")
    }
    try {
        await mongoose.connect(process.env.MONGODB_URI)
        console.log('Db Connect');
    } catch (error) {
        console.log('Db Error', error)
    }
}