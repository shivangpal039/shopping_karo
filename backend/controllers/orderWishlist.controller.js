import { User } from "../model/user.model.js";
import { Product } from "../model/product.models.js";
import { Order } from "../model/orderDetail.model.js";
import { OrderDelivery } from "../model/orderDelivery.model.js";
import { Wishlist } from "../model/wishlist.model.js";

import { asyncHandler } from "../utils/ASYNCHANDLER.js";
import { API_ERROR } from "../utils/API_ERROR.js";
import { API_RESPONSE } from "../utils/API_RESPONSE.js";

const userId = (req)=>{
    const user = req.user?._id;

    if(!user){
        throw new API_ERROR(401,"User not found");
    }
   return user;
}

const Checkrole = (req) =>{
    const role = userId(req).role;

    if(role !== "deliverypartner"){
        throw new API_ERROR(403,"Only delivey Partener are assigned for this role")
    }
}


const createWishlist = asyncHandler(async(req,res)=>{
    const userId = userId(req);

    const {productId,addTime} = req.body;

    if(!productId){
        throw new API_ERROR(400,"Product Id is required");
    }



    // const wishlist = await Wishlist.findOne({userID});

    const updated = await Wishlist.findOneAndUpdate(
        {userId},
        {$push :{prodList:{productId , addTime :addTime || new Date}}},
        {new:true,upsert:true}
    )
    
    if(!updated){
        throw new API_ERROR(400,"Something went wrong");
    }

    return res.status(200).json(
        new API_RESPONSE(
            200,
            
                updated
            ,
            "Wishlist created"
        )       
    )

});

const getWishlist = asyncHandler(async(req,res)=>{
    const userId = userId(req);

    const wishlistItems = await Wishlist.findOne({userId}).populate('prodList.productId');

    return res.status(200).json(
        new API_RESPONSE(
            200,
            {wishlistItems},
            "Wishlist items fetched"
        )
    )
});

const removeWishlist = asyncHandler(async(req,res)=>{

    const userId = userId(req);
    const {productId} = req.body;

    const updated = await Wishlist.findOneAndUpdate(
        {userId},
        {$pull :{prodList:{productId}}},
        {new:true}
    );

    if(!updated){
        throw new API_ERROR(404,"Wishlist not found")
    }

    return res.status(200).json(
        new API_RESPONSE(
            200,
            updated.prodList,
            "Product removed"
        )
    )
});

const createOrder = asyncHandler(async(req,res)=>{
    const userId = userId(req);

    const {productId,addTime,OrderStatus} = req.body;

    const updated = await Order.findOneAndUpdate(
        {userId},
        {$push:{product:{productId}}},
        {$set:{OrderStatus:true}},
        {$push:{addTime:new Date}},
        {new:true,upsert:true}
    );

    if(!updated){
        throw new API_ERROR(404,"Order not found")
    };

    return res.status(200).json(
        new API_RESPONSE(
            200,
            {product : updated.product,
            Orderplace :updated.OrderStatus}
        )
    )
});

const getOrder = asyncHandler(async(req,res)=>{

    const userId = userId(req);

    const updated = await Order.findOne({userId});

    if(!updated){
        throw new API_ERROR(404,"Order not found")
    };

    return res.status(200).json(
        new API_RESPONSE(200,updated,"Order fetched successfully")
    )

});

const cancelOrder = asyncHandler(async(req,res)=>{

    const {orderId} = req.body;

    const deleteItem = await findOneAndDelete({orderId});

    if(!deleteItem){
        throw new API_ERROR(404,"Order details not found")
    }

    return res.status(200).json(
        new API_RESPONSE(200,{deleteItem},"Order removed")
    )
});

const getDelivery = asyncHandler(async(req,res)=>{

    const deliveryPartener = userId(req);

    Checkrole(req);

    const {orderId} = req.body;

    if(!orderId){
        throw new API_ERROR(400,"orderId not found")
    }

    const alreadyTake =  await OrderDelivery.findOne({orderId});

    if(alreadyTake){
        throw new API_ERROR(400,"Already TakenBy A delivery Partener")
    }

    const order = OrderDelivery.create(
        {
            deliveryPartener,
            orderId,

        }
    )

    if(!order){
        throw new API_ERROR(404,"Order details are not found")
    }

    return res.status(200).json(
        new API_RESPONSE(
            200,
            order,
            "Order Taken"
        )
    )

})

const deliverItem = asyncHandler(async(req,res)=>{
    const {orderId,deliveryStatus} = req.body;

    Checkrole(req);

    const update = await OrderDelivery.findOneAndUpdate({orderId},{$set : {deliveryStatus:true}});

    return res.status(200).json(
        new API_RESPONSE(200,update,"Order Delivered")
    )
})



export {createWishlist,
    getWishlist,
    removeWishlist,
    createOrder,
    getOrder,
    cancelOrder,
    getDelivery,
    deliverItem
};