import express from "express";

const app = express();

app.use(express.json());
app.use(express.urlencoded());

app.get('/',(rq,res)=>{
    res.send("first page");
    console.log("app is running");
})


export default app;