import mongoose, { Schema } from "mongoose";

const productSchema = new Schema(
    {
        image :{
            url:{
                type:String,
                required:true,
            },
            fileId:{
                type:String,
            },
        },
        productType :{
            type:String,
            enum:["Electronics","Home & Kitchen","Fashion","Beauty & Personal Care","Sports & Fitness","Gamming","Books","Automotive","Baby product","Groceries"],
            default:"",

        },
        productName :{
            type:String,
            required:true,
            trim:true,
        },
        productPrice:{
            type:Number,
            required:true,
            trim:true,
        },
        discount:{
            type:Number,
            default:0,
            trim:true,
        },
        discription:{
            type:String,
            trim:true,
            required:true,
        },
        sellerId :{
            type:Schema.Types.ObjectId,
            ref:"User",
            required:true,
            trim:true,
        },
    },
    {
        timestamps:true,
    }
);

export default mongoose.model("Product",productSchema);