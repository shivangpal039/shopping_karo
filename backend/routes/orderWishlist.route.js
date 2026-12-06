import { 
    createWishlist,
    getWishlist,
    removeWishlist,
    createOrder,
    getOrder,
    cancelOrder,
    getDelivery,
    deliverItem
} from "../controllers/orderWishlist.controller.js";

import express from "express"
import verifyToken from "../middleware/auth-middleware.js";

const router = express.Router();


router.route('/create-wishlist').post(verifyToken,createWishlist);
router.route('/get-wishlist').get(verifyToken,getWishlist);
router.route('/removeWishlistItem').patch(verifyToken,removeWishlist);

router.route('/create-order').post(verifyToken,createOrder);
router.route('/get-order').get(verifyToken,getOrder);
router.route('/cancel-order').delete(verifyToken,cancelOrder);

router.route('get-delivery').post(verifyToken,getDelivery);
router.route('/deliver').patch(verifyToken,deliverItem);

export default router;