// require("dotenv").config({ path: "./.env" });
// import mongoose from "mongoose"; : aa use nathi karta atle kem ke tene import karvi chavi db mathi
// import { DB_NAME } from "./constants.js" : aa use nathi karta atle kem ke tene import karvi chavi db mathi


import dotenv from "dotenv";
import connectDB from "./db/index.js";

dotenv.config({
    path: "./.env" 
});
connectDB();





//method 1 for connecting to the database

/*import express from "express";
const app =express();

;( async ()=>{
    try{
       await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);

       app.on("error", (error) => {
           console.error("ERROR:", error);
           throw error;
       });

       app.listen(process.env.PORT, () => {
           console.log(`Server is running on port ${process.env.PORT}`);
       });
    }catch(error){
        console.error("ERROR:",error);
        throw error;
    }
})()*/