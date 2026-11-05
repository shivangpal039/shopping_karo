import {User} from "../model/user.model.js"
import { API_ERROR } from "../utils/API_ERROR.js"
import { asyncHandler } from "../utils/ASYNCHANDLER.js"

import jwt from "jsonwebtoken"

const verifyToken = asyncHandler(async(req , res , next)=>{
    const token = req.cookies?.accessToken || req.header("Authorization")?.replace("bearer");

    if(!token){
        throw new API_ERROR(401,"Unauthorize request");
    }

    try {
        const decodeToken = jwt.verify(token,process.env.ACCESS_TOKEN_SECRET);
        const user = await User.findById(decodeToken?._id).select("-password -emailVerificationToken -refreshToken -emailVerificationTokenExpiry -isEmailVerified -isMobileVerified -createdAt -updatedAt ");

        if(!user){
            throw new API_ERROR(401,"Invalid access token");
        }

        req.user = user;
        next();
        
    } catch (error) {
        throw new API_ERROR(401,"Invalid access token");
    }
})

export default verifyToken;