import { User } from "../model/user.model.js";
import { API_ERROR } from "../utils/API_ERROR.js";
import { asyncHandler } from "../utils/ASYNCHANDLER.js";
import jwt from "jsonwebtoken";

const verifyToken = asyncHandler(async (req, res, next) => {
    console.log("--- DEBUG AUTH START ---");
    console.log("Incoming Cookies:", req.cookies);
    console.log("Incoming Auth Header:", req.header("Authorization"));

    // 1. Try to get token from cookies first
    let token = req.cookies?.accessToken;

    // 2. If not in cookies, try the Authorization header
    if (!token) {
        const authHeader = req.header("Authorization");
        if (authHeader && authHeader.startsWith("Bearer ")) {
            token = authHeader.replace("Bearer ", "");
        }
    }

    // 3. If still no token found anywhere, fail
    if (!token) {
        console.log("❌ Authentication Failed: No token found in cookies or headers.");
        throw new API_ERROR(401, "Your account cannot be authenticated.");
    }

    try {
        const decodeToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
        
        const user = await User.findById(decodeToken?._id).select(
            "-password -emailVerificationToken -refreshToken -emailVerificationTokenExpiry -isEmailVerified -isMobileVerified -createdAt -updatedAt"
        );

        if (!user) {
            console.log("❌ Authentication Failed: User ID from token not found in database.");
            throw new API_ERROR(401, "Your account cannot be authenticated.");
        }

        console.log("✅ Authenticated successfully for user:", user.username);
        req.user = user;
        next();
    } catch (error) {
        console.log("❌ Authentication Failed (JWT Error):", error.message);
        throw new API_ERROR(401, "Your account cannot be authenticated.");
    }
});

export default verifyToken;