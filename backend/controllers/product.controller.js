import {Product} from "../model/product.models.js";
import imageKit from "../config/image_kit.js";
import { asyncHandler } from "../utils/ASYNCHANDLER.js";
import { API_ERROR } from "../utils/API_ERROR.js";
import { API_RESPONSE } from "../utils/API_RESPONSE.js";



const createProduct = asyncHandler ( async (req,res) =>{

    if(req.user.role != "seller"){
        throw new API_ERROR(403,"Only seller can add product");
    }

    const {
        productName,
        productPrice,
        description,
        discount,
    } = req.body;

    if(!productName){
        throw  Error("Product name reqired !");
        
    };

    const image = req.file;

    if(!image){
       throw new API_ERROR(400, "Product image required!");
    } 

    const uploadImage = await imageKit.upload(
    {
        file: image.buffer,
        fileName: `${Date.now()}-${image.originalname}`,
    }
    )


    if(!productPrice){
        throw  Error("Product price required !");
    }

    if(!description){
        throw  Error("Product description is required !")
    }

    const sellerId = req.user._id;

    const product = await Product.create({
        productName,
        productPrice,
        description,
        discount,
        sellerId,
        image :{
            url:uploadImage.url,
            fileId:uploadImage.fileId,
        }

    })

    if(!product){
        throw new API_ERROR(402,"Product not created");
    }

    return res.status(201).json(
         new API_RESPONSE(
            201,
            product,
            "Product created successfully"
         )
    );

})

export default createProduct;

