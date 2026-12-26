import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { createProduct } from "../controller/product.controller.js";
import multer from "multer";

const router = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 1 * 1024 * 1024, // 1MB
  },
});

router.post(
  "/",
  //_______________ check is user authenticate or not _____________
  authenticate,
  //_______________ check the role is seller or not _____________
  (req, res, next) => {
    if (req.user.role !== "seller") {
      return res.status(403).json({
        message: "User is not authorized to create product.",
      });
    }

    next();
  },
  //_______________ required for reading the data from req.body if the formate is form-data _____________
  upload.array("image", 5),
  //_______________ Parse the complex data like object and array into json _____________
  (req, res, next) => {
    req.body.price = JSON.parse(req.body.price);
    req.body.sizes = JSON.parse(req.body.sizes);
    next();
  },
  createProduct,
);

export default router;
