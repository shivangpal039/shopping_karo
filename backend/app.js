import express from "express";
import { API_RESPONSE } from "./utils/API_RESPONSE.js";
import cookieParser from "cookie-parser"

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());

import authRouter from "./routes/auth-routes.js";

app.use("/api/v1/auth",authRouter);

app.get('/',(req,res)=>{
    res
    .status(200)
    .json(new API_RESPONSE(200,{},"server is running"))
})


export default app;