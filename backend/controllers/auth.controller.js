import { cookie } from "express-validator";
import { User } from "../model/user.model.js";
import { API_ERROR } from "../utils/API_ERROR.js";
import { API_RESPONSE } from "../utils/API_RESPONSE.js";
import {asyncHandler} from "../utils/ASYNCHANDLER.js"

import jwt from "jsonwebtoken"

const generateAccessTokenRefreshToken = async (userId) => {
    try {
        
        const user = await User.findById(userId);
        const accessToken = user.generateAccessToken();
        const refreshToken = user.generateRefreshToken();

        user.refreshToken = refreshToken;
        await user.save({validateBeforeSave:false});

        return {accessToken , refreshToken};

    } catch (error) {
        // console.log("error:",error);
        // throw error;
        throw new API_ERROR(500,"Something went wrong while generating access token");
    }
}

const registerUser = asyncHandler( async (req , res) =>{
   

    
    
   const {
    fullname,
    username,
    email,
    password,
    mobile,
    address
    } = req.body;

   
    const existedUser = await User.findOne({
        $or:[{username},{email}],
    });


    

    if(existedUser){
        throw new API_ERROR(409,"User already existed",[]);
    };
    
    const user = await User.create({
    fullname,    
    username,
    email,
    password,
    mobile,
    address,
    isEmailVerified: false,
    isMobileVerified: false,
});

 
   

    const {unHashedToken , hashedToken , tokenExpiry} = user.generateTemporaryToken();
    
    // email and mobile verification and token expiry 

    user.save({validateBeforeSave:false});

    const createsUser = await User.findById(user._id).select("-password -emailVerificationToken -refreshToken -emailVerificationTokenExpiry");

    console.log(createsUser); // gives id , full name , username , email , mobile , address

    if(!createsUser){
        throw new API_ERROR(500,"Something went wrong while genrating user");
    }

    // console.log("Database:", mongoose.connection.name);
    // console.log("Collection:", User.collection.name);

    return res.status(201).json(
        new API_RESPONSE(
            
                200,
                {user : createsUser},
                "User registered ",
            
        )
    )
    
})

const login = asyncHandler( async (req , res) =>{
    const {email,username,password} = req.body;

    if(! (email || username)){
        throw new API_ERROR(400,"email or username is required");
    }
    if(!password) {
        throw new API_ERROR(400, "password is required");
    }

    const user = await User.findOne({
        $or:[{username},{email}]
    });

    if(!user){
        throw new API_ERROR(400,"User does not exist");
    }

    const isPasswordValid = await user.isPasswordCorrect(password);

    if(!isPasswordValid){
        throw new API_ERROR(400,"invalid password");
    }

    const {accessToken,refreshToken} = await generateAccessTokenRefreshToken(user._id);

    const loggedInUser = await User.findById(user._id).select("-password -emailVerificationToken -refreshToken -emailVerificationTokenExpiry");

    // const options = {
    //     httpOnly : true,
    //     secure: true,
    // };
    const options = {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
    };
    return res.status(200)
    .cookie("accessToken",accessToken,options)
    .cookie("refreshToken",refreshToken,options)
    .json(
        new API_RESPONSE(
            200,
            {user:loggedInUser,
            },
            "user logged in successfully"
            
        )
    )


})

const logout = asyncHandler(async(req,res) =>{
    await User.findByIdAndUpdate(
        req.user._id,
        {
            $set:{
                refreshToken :"",
            },
            
        },
        {
            new:true,
        }
    );

    const options = {
        httpOnly:true,
        secure:true,
    };

    res.status(200)
    .clearCookie('accessToken',options)
    .clearCookie('refreshToken',options)
    .json(
        new API_RESPONSE(200,req.user,"user logout")
    )
});

const getUser = async(req , res) =>{
    return res.status(200)
    .json(new API_RESPONSE(200,req.user,"user details"))
}

export {
    generateAccessTokenRefreshToken,
    registerUser,
    login,
    getUser,
    logout,
}