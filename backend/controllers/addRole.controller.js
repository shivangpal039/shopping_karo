import { API_RESPONSE } from "../utils/API_RESPONSE.js";
import { asyncHandler } from "../utils/ASYNCHANDLER.js"
import {User} from "../model/user.model.js"
import jwt from "jsonwebtoken"
import { API_ERROR } from "../utils/API_ERROR.js";



const roleChange = asyncHandler(async (req , res) =>{
    const {role} = req.body;

    const user = req.user;

    const allowedRoles = ['seller', 'deliverypartner'];
    


    if (!allowedRoles.includes(role)) {
        throw new API_ERROR(400, "Invalid role");
    }
    
    if (user.role.includes(role)) {
        throw new API_ERROR(400, "Role already assigned");
    }

    user.role.push(role)
    await user.save();

    return res.status(201).json(
        new API_RESPONSE(201,user,"User role added successfully")
    );
    
})

export default roleChange