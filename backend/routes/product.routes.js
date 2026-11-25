import express from "express"
import {createProduct,
    productFeed
} from "../controllers/product.controller.js"
import upload from "../middleware/multer.middleware.js"
import verifyToken from "../middleware/auth-middleware.js"


const router = express.Router()

router.route("/createproduct").post(verifyToken, upload.single("image"),createProduct);

router.route("/feed").get(
    verifyToken,
    productFeed
)

export default router