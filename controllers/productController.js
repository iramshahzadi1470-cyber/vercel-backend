const productModel = require("../models/productSchema");
const createProduct = async (req, res) => {
  try {
    const product = await productModel.create(req.body);
    res.status(201).json({
      message: "Product created succesfully",
      success: true,
      data: product,
    });
  } catch (error) {
    res.status(500).json({
      message: "Product not created due to server error",
      success: false,
    });
  }
};
const getProduct = async (req, res) => {
  try {
    const products = await productModel.find({});

    res.status(200).json({
      message: "Products fetched successfully",
      success: true,
      data: products,
    });
  } catch (error) {
    console.log("Get Products Error:", error);

    res.status(500).json({
      message: "Products could not be fetched",
      success: false,
    });
  }
};

const updateProduct = async (req, res) => {
  try {
    const updation = await productModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true },
    );
    res.status(201).json({
      message: "Product updated successfully",
      success: true,
      data: updation,
    });
  } catch (error) {
    res.status(500).json({
      message: "Products could not be updated",
      success: false,
    });
  }
};
const deleteProduct = async (req, res) => {
  try {
    const delProduct = await productModel.findByIdAndDelete(req.params.id);
    res.status(201).json({
      message: "Product deleted successfully",
      success: true,
      data: delProduct,
    });
  } catch (error) {
    res.status(500).json({
      message: "Products could not be deleted",
      success: false,
    });
  }
};
const getSingleProduct = async (req, res) => {
  try {
    console.log("Received Product ID:", req.params.id);

    const product = await productModel.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    console.log("Single Product Error:", error);

    res.status(500).json({
      success: false,
      message: "Could not fetch product",
    });
  }
};
module.exports = {
  createProduct,
  getProduct,
  updateProduct,
  deleteProduct,
  getSingleProduct,
};
