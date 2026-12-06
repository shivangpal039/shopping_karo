import express from "express"
import createProduct from "../controllers/product.controller.js"
import upload from "../middleware/multer.middleware.js"
import verifyToken from "../middleware/auth-middleware.js"


const router = express.Router()

router.post(
    "/createproduct",
    verifyToken,
    upload.single("image"),
    createProduct,
);

export default router