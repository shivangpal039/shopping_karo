import {validatorResult} from "express-validator"
import { API_ERROR } from "../utils/API_ERROR.js"

const validator = (req , res , next) =>{
    const error = validatorResult(req);
    if(error.isEmpty()){
        return next();
    }

    const extractError = [];
    error.array().map((err) => {
        extractError.push(
            {[err.path] : err.msg
    });
    throw new API_ERROR(422, "RECIEVED DATA IS NOT VALID",extractError);
    })
}

export {validator};