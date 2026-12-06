import mongoose, { Schema } from "mongoose";

const orderSchema = new Schema(
    {
        userID :{
            type : Schema.Types.ObjectId,
            ref : "User",
            required : true
        },
        product : [
            {
                productId : {
                    type : Schema.Types.ObjectId,
                    ref : "Product",
                    required : true
                }
            }
        ],
        addTime : {
            type : Date,
            default : Date.now,
        },
        OrderStatus :{
            type : Boolean,
            default : false,
            required:true
        }
    },
    {timestamps : true}
);

export const Order = mongoose.model("Order",orderSchema);