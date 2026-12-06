import mongoose, { Schema } from "mongoose";

const orderDeliverySchema = new Schema(
    {
        deliverypartenerId : {
            type : Schema.Types.ObjectId,
            ref : "User",
            required : true
        },
        order : {
            orderId : {
                type : Schema.Types.ObjectId,
                ref :"Order",
                required : true
            }
        },
        deliveryStatus :{
            type:Boolean,
            default:false,
            required:true
        }
    },
    {timestamps : true}
);

export const OrderDelivery = mongoose.model("OrderDelivery",orderDeliverySchema);