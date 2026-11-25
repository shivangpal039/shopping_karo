import Product from "../model/product.models.js";
import imageKit from "../config/image_kit.js";
import { asyncHandler } from "../utils/ASYNCHANDLER.js";
import { API_ERROR } from "../utils/API_ERROR.js";
import { API_RESPONSE } from "../utils/API_RESPONSE.js";

const createProduct = asyncHandler(async (req, res) => {
    try {
        
        
        // 1. Validate seller role
        const userRole = req.user?.role;
        const isSeller = Array.isArray(userRole) 
            ? userRole.includes("seller") 
            : userRole === "seller";

        if (!isSeller) {
            throw new API_ERROR(403, "Only seller can add product");
        }

        const { productName, productPrice, discription, discount, productType } = req.body;

        if (!productName || !productPrice || !discription) {
            throw new API_ERROR(400, "All required fields must be filled!");
        }

        const image = req.file;
        if (!image) {
            throw new API_ERROR(400, "Product image required!");
        }

        
        const uploadImage = await imageKit.upload({
            file: image.buffer,
            fileName: `${Date.now()}-${image.originalname}`,
        });

        if (!uploadImage || !uploadImage.url) {
            throw new API_ERROR(500, "Image upload failed");
        }

        
        const product = await Product.create({
            productName,
            productPrice,
            discription,
            discount: discount || 0,
            productType,
            sellerId: req.user._id,
            image: {
                url: uploadImage.url,
                fileId: uploadImage.fileId,
            }
        });

        return res.status(201).json(
            new API_RESPONSE(201, product, "Product created successfully")
        );

    } catch (error) {
        console.error("🔥 ACTUAL CONTROLLER ERROR:", error); 
        console.error("🔥 ImageKit Full Error Response:", error.response || error.message);
        throw error;
    }
});

const productFeed = asyncHandler(async (req, res) => {
    
        // 1. Get page number and limit from query params (default to page 1, limit 10)
        const page = parseInt(req.query.page, 10) || 1;
        const limit = parseInt(req.query.limit, 10) || 10;
        const productType = req.query.productType;

        let query = {};
        if (productType) {
            query.productType = productType;
        }

        // 2. Calculate how many documents to skip
        const skip = (page - 1) * limit;

        // 3. Fetch products and total count simultaneously
        const [products, totalProducts] = await Promise.all([
            Product.find(query)
                .sort({ createdAt: -1 }) // Sort by newest first
                .skip(skip)
                .limit(limit)
                .select("productName productPrice discount image.url productType"),
            Product.countDocuments(query)
        ]);

        const totalPages = Math.ceil(totalProducts / limit);
        const hasNextPage = page < totalPages;
        const hasPrevPage = page > 1;

        return res.status(200).json(
            new API_RESPONSE(
                200,
                {
                    products,
                    currentPage:page,
                    totalPages,
                    totalProducts,
                    hasNextPage : page < totalPages,
                    hasPrevPage: page > 1
                },
                "product feed fetched successfully"
            )
        );
             
});

export { createProduct, productFeed };