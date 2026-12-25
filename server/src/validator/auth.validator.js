import {body, validationResult} from "express-validator"

export const registerValidator = [

    body("email")
        .exists().withMessage("Email is required.").bail()
        .trim()
        .isEmail().withMessage("Enter valid email address."),
    
    body("name")
        .exists().withMessage("Name is required.").bail()
        .isString().withMessage("Name must be string.")
        .trim()
        .isLength({min:3,max:50}).withMessage("name length must be between 3 to 50"),
    body("password")
        .exists().withMessage("Password is required.").bail()
        .isString().withMessage("Password must be in string.")
        .trim()
        .isLength({min:6}).withMessage("Password must be minimum 6 character long"),

    (req,res,next)=>{
        const errors = validationResult(req)

        if(!errors.isEmpty()){
            return res.status(400).json({
                message:"Invalid Request",
                errors:errors.array()
            })
        }
        next()
    }
]

export const loginValidator = [
    body("email")
        .exists().withMessage("Email is required").bail()
        .isString().withMessage("Email must be string value").bail()
        .trim()
        .isEmail().withMessage("Enter a valid email address."),
    body("password")
        .exists().withMessage("Password is required").bail()
        .trim(),
    
    (req,res,next) =>{
        const errors = validationResult(req)
        if(!errors.isEmpty()){
            return res.status(400).json({
                message: "Invalid data",
                errors: errors.array()
            })
        }
        next()
    }
]
