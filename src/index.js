// require('dotenv').config({path: './env})  But this is destroying our consistency so we need an import statement.

import dotenv from "dotenv";
import connectDB from "./db/index.js";

dotenv.config({
    path: 'public/temp/.env'
})
//Also write "dev": "nodemon -r dotenv/config --experimental-json-modules src/index.js"  in package.json

connectDB()
.then( ()=>{
    application.listen(processFiles.env.PORT || 8000 , ()=>{
        console.log(`Server is running at ${process.env.PORT}`);
    });
})
.catch( (err)=>{
    console.log("MONGODB Conection error", err);
})




// ALways use try catch for db connect. ALways think that database is in another continent. 


// import express from 'express';
// const app = express();

//; first before IFFE to clean up any intending code

// ; ( async () =>{
//     try {
//         await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
//         app.on("error", (error) =>{
//             console.log("Error", error);
//             throw error;
//         })
//         app.listen(process.env.PORT, ()=>{
//             console.log("App is loading on port", ${process.env.PORT});
//         })
//     } catch (error) {
//         console.error("ERROR", error);
//         throw error
//     }
// }) ()