import { API_RESPONSE } from "../utils/API_RESPONSE.js"
import { asyncHandler } from "../utils/ASYNCHANDLER.js"

const HealthCheck = asyncHandler(async(req,res) =>{
    res
    .status(200)
    .json(new API_RESPONSE(200,{},"server is running"))
})

export {HealthCheck};