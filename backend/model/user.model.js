import mongoose,{Schema} from "mongoose";
import bcrypt from "bcrypt";
import crypto from "crypto";
import jwt from "jsonwebtoken"
import { type } from "os";

const userSchema = new Schema(
    {
        role :{
            type:[String],
            enum :['admin','customer','deliverypartner','seller'],
            default:['customer'],
        },
        avatar :{
            type :{
                url : String,
                localpath : String,
            },
            default :{
                url : String,
                localpath : String,
            },
        },
        username :{
            type :String,
            required : true,
            unique : true,
            trim :true,
            index : true,
        },
        email :{
            type:String,
            required:true,
            unique:true,
            trim:true,
            lowercse:true,
        },
        fullname :{
            firstname:{
                type : String,
                required: true,
                trim:true,
            },
            middlename:{
                type : String,
                trim:true,
            },
            lastname:{
                type:String,
                trim:true,
            },
        },
        mobile:{
            type:String,
            required:true,
            trim:true,

        },
        password:{
            type:String,
            required:true,
            trim:true,
        },
        address :{
            houseNo:{
                type:String,
                trim:true,
            },
            street :{
                type:String,
                trim:true,
            },
            area:{
                type:String,
                trim:true,
            },
            city:{
                type:String,
                trim:true,
            },
            district:{
                type:String,
                trim:true,
            },
            state:{
                type:String,
                trim:true,
            },
            pinCode:{
                type:String,
                trim:true,
            },
            country:{
                type:String,
                trim:true,
            },
        },
        isEmailVerified:{
            type:Boolean,
            default:false,
        },
        isMobileVerified:{
            type:Boolean,
            default:false,
        },
        refreshToken:{
            type:String,

        },
        forgotPasswordExpiry:{
            type:Date,
        },
        forgotPasswordToken :{
            type:String,
        },
        forgotEmailToken :{
            type:String,
        },
        forgotEmailExpiry :{
            type:Date,
        },


    },
    {
        timestamps:true,
    },
);

userSchema.pre("save", async function () {
    if (!this.isModified("password")) return;

    this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.isPasswordCorrect = async function (password) {
    return bcrypt.compare(password,this.password);
};

userSchema.methods.generateAccessToken = function(){
    return jwt.sign(
        {
            _id:this._id,
            email:this.email,
            username:this.username,
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn:process.env.ACCESS_TOKEN_EXPIRY,
        },
    );
};

userSchema.methods.generateRefreshToken = function(){
    return jwt.sign(
        {
            _id:this._id,
            email:this.email,
            username:this.username,
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn:process.env.REFRESH_TOKEN_EXPIRY,
        },
    );
};

userSchema.methods.generateTemporaryToken = function() {
    const unHashedToken = crypto.randomBytes(10).toString("hex");

    const hashedTOKEN = crypto.createHash("sha256").update(unHashedToken).digest("hex");

    const tokenExpiry = Date.now() + (20*1000*60)

    return {unHashedToken,hashedTOKEN,tokenExpiry};
}

export const User = mongoose.model("User",userSchema);