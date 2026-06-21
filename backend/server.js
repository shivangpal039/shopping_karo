import connectionDB from "./db/mongo_connection.js";
dotenv.config({
    path:"./.env",
});



import dotenv from 'dotenv'
import app from './app.js';


const port = process.env.PORT || 3000;




connectionDB()
.then( ()=>{
    
        app.listen(port ,()=>{
            console.log(`the app is running at port http://localhost:${port}`);
        });
    })      
    
    .catch((err)=>{
        console.log("mongoDB connection error",err);
        process.exit(1);
    });
        
    



// app.get('/',(req,res) =>{
//     res.send("<h1>Hi there</h1> <p>this is basic page now</p>");
// })

// app.listen(port,()=>{
//     console.log("app is running");
// })