import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    minLength: 2,
    maxLength: 100,
  },
  description: {
    type: String,
    required: true,
    minLenght: 20,
    maxLength: 500,
  },
  image: {
    type: [
      {
        type: String,
      },
    ],
    validation: {
      validator: function (image) {
        image.length <= 5;
      },
      message: "A product can have at most 5 images",
    },
  },
  price: {
    amaount: {
      type: Number,
      required: true,
    },
    currency: {
      type: String,
      enum: ["INR", "USD"],
      default: "INR",
    },
  },
  sizes: {
    size: {
      type: String,
      enum: ["S", "M", "L", "XL", "XXL"],
      required: true,
    },
    stock: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  saller: {
    type: mongoose.Types.ObjectId,
    ref: "users",
    required: true,
  },
  published: {
    type: Boolean,
    default: false,
  },
});

const productModel = mongoose.model("products", productSchema);
export default productModel;
