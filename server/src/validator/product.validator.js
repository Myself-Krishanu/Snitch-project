import {body, validationResult} from "express-validator"

export const createProductValidator = [

    body("title")
        .exists().withMessage("Title must required.").bail()
        .isString().withMessage("Title must be string").bail()
        .trim()
        .isLength({min:2,max:100}).withMessage("Title must be between 2 to 100 characters.").bail()
        .isAlpha("en-US",{ignore:" "}).withMessage("Title must be contain only english alphabet.").bail(),
    
    body("description")
        .exists().withMessage("Description must required.").bail()
        .isString().withMessage("Description must be in String.").bail()
        .trim()
        .isLength({min:10,max:500}).withMessage("Description must be between 10 to 500 character."),

    body("price.amount")
        .exists().withMessage("Price amount must required.").bail()
        .isFloat({min:0}).withMessage("price amount must be floating and it must be greater than 0."),

    body("price.currency")
        .exists().withMessage("Currency must required").bail()
        .isString().withMessage("Currency must be in String.").bail()
        .isIn(["INR","USD"]).withMessage("Currency must be INR or USD"),
    
    body("size")
        .exists().withMessage("size must be required.").bail()
        .isArray().withMessage("Sizes must be an array of object"),

    body("sizes.*.size")
        .exists().withMessage("Size must be present in every entries of array").bail()
        .isString().withMessage("sizes must be string.").bail()
        .isIn(["S", "M", "L", "XL", "XXL"]).withMessage("sizes must be S, M, L, XL, XXL").bail(),
    
    body("sizes.*.stock")
        .exists().withMessage("Stock must be present in sizes array.").bail()
        .isInt({min:0}).withMessage("Stock must be positive integer value"),

    (req,res,next)=>{
        const errors = validationResult(req)

        if(!errors.isEmpty()){
            return res.status(400).json({
                message:"Invalid requiest",
                errors: errors.array()
            })
        }
        next()
    }
]

