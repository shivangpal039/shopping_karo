import express from "express";
import { API_RESPONSE } from "./utils/API_RESPONSE.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({extends:true}));

app.get('/',(req,res)=>{
    res
    .status(200)
    .json(new API_RESPONSE(200,{},"server is running"))
})


export default app;