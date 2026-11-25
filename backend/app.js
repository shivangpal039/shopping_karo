import express from "express";
import cors from "cors"
import cookieParser from "cookie-parser"

import { API_RESPONSE } from "./utils/API_RESPONSE.js";
import authRouter from "./routes/auth-routes.js";
import productRouter from "./routes/product.routes.js"

const app = express();

// middleware
app.use(cors({
  origin: ["http://localhost:5173"],
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE"],
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());


app.use("/api/v1/auth",authRouter);

app.use("/api/v1/product",productRouter);

app.use((err, req, res, next) => {
    // Fallback to 500 if status code is missing
    const statusCode = err.statusCode || 500;
    
    return res.status(statusCode).json({
        success: false,
        message: err.message || "Internal Server Error",
        error: err.error || []
    });
});

app.get('/',(req,res)=>{
    res
    .status(200)
    .json(new API_RESPONSE(200,{},"server is running"))
})


export default app;