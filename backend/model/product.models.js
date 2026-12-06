import mongoose, { Schema } from "mongoose";

const productSchema = new Schema(
    {
        image :{
            url:{
                type:String,
                require:true,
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
            require:true,
            trim:true,
        },
        productPrice:{
            type:Number,
            require:true,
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
            require:true,
        },
        sellerId :{
            type:Schema.Types.ObjectId,
            ref:"User",
            require:true,
            trim:true,
        },
    },
    {
        timestamps:true,
    }
);

export const Product = mongoose.model("Product",productSchema);