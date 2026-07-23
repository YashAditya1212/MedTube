import express from 'express'
import cors from 'cors';
import cookieParser from 'cookie-parser';


const app = express()

app.use(cors({
    origin:process.env.CORS_ORIGIN,
    credentials:true
}));
// Now we need to accept data in json format. But also specify the limit to stop crash. 
app.use(express.json({
    limit:'16kb'
}));

// Data can also come in the form of encoded url
app.use(express.urlencoded({
    extended:true,
    limit:'16kb'
}));
//public folder to keep assets
app.use(express.static("public"));

app.use(cookieParser());





export {app}