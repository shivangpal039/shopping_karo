import mongoose, { Schema } from "mongoose";

const wishlistSchema = new Schema(
    {
        userId :{
            type : Schema.Types.ObjectId,
            ref : "User",
            required : true

        },
        prodList :[
            {
                productId :{
                    type : Schema.Types.ObjectId,
                    ref : "Product",
                    required : true
                },
                addTime : {
                    type : Date,
                    default : Date.now,
                    required : true
                }
            }
        ]
    },
    {timestamps : true}
)

export const  Wishlist = mongoose.model("Wishlist",wishlistSchema);