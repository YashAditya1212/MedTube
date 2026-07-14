import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDB= async () => {
    try {
        const connectionInstance=await mongoose.connect( `${process.env.MONGODB_URI}/${DB_NAME}`)
        console.log(`\n MongoDB client connected!! DB Host: ${ connectionInstance.connection.host}`)
    //                                                     This helps to check if we have connected to the correct host or not                                               
    } catch (error) {
        console.log("MONGODB error", error);
        //This is important to console as it helps in debugging
        process.exit(1);
    }
}

export default connectDB;