import {Router} from "express"

import {
    generateAccessTokenRefreshToken,
    registerUser,
    login,
    logout
} from "../controllers/auth.controller.js"

import { validator } from "../middleware/validator-middleware.js"
import verifyToken from "../middleware/auth-middleware.js"

const router = Router();

router.route("/register").post(validator,registerUser);
router.route("/login").post(validator,login);

router.route("/logout").post(verifyToken,logout)

export default router;