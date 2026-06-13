import express from "express"

const app = express();

const port = 8000;

app.get('/',(req,res) =>{
    res.send("<h1>Hi there</h1> <p>this is basic page now</p>");
})

app.listen(port,()=>{
    console.log("app is running");
})