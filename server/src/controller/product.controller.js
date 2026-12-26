import productModel from "../models/product.model.js";

export async function createProduct(req,res){
    
    console.log(req.body)
    console.log(req.file)

    res.status(201).json({
        message:"product created successfully."
    })
} 