// amam apde express ne import karisu
// amam apde express ne initialize karisu:
 
import express from "express";
import cors from 'cors';
import cookieParser from 'cookie-parser';
const app = express();  

// aa je middleware and config mate apde (.use) no use karisu, je apde request ne parse karva mate use karisu:
app.use(cors(
    {
        origin: process.env.CORS_ORIGIN || "http://localhost:3000",

    }
));

// have apde some limit ne set karvi pade atle ke apde json ne parse karva mate use karisu ane app.express.json() no use karisu:

app.use(express.json({limit: "50mb"}));

// have apde data jyare URL encode thay tyare parse karva mate use karisu:
app.use(express.urlencoded({limit: "50mb", extended: true}));

/* have koi pan asset ffile che , pics , svg , pdf che to tene server par rakhva mate 
app.use(express.static("public"));  aa no use karishu atle apde pubilc namnu folder banavyu hatu */

app.use(express.static("public"));

// have apde cookie parser no use karisu, je apde cookie ne parse karva mate use karisu:

app.use(cookieParser());


export default app;