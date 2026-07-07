import {Router} from "express"

import {
    generateAccessTokenRefreshToken,
    registerUser,
    login,
    logout,
    getUser
} from "../controllers/auth.controller.js"

import roleChange from "../controllers/addRole.controller.js"

import { validator } from "../middleware/validator-middleware.js"
import verifyToken from "../middleware/auth-middleware.js"

const router = Router();

router.route("/register").post(validator,registerUser);
router.route("/login").post(validator,login);
router.route("/profile").get(verifyToken,getUser);

router.route("/logout").post(verifyToken,logout);
router.route("/addrole").patch(verifyToken,roleChange);

export default router;