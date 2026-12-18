const userModel = require("../models/userSchema");
const bcrypt = require("bcrypt");
const createUser = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;
    const hashPassword = await bcrypt.hash(password, 10);
    const User = await userModel.create({
      fullName: fullName,
      email: email,
      password: hashPassword,
    });
    res.status(201).json({
      message: "user created succesfully",
      success: true,
      data: {
        fullName: fullName,
        email: email,
        password: hashPassword,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "user not created due to server error",
      success: false,
    });
  }
};
const getUser = async (req, res) => {
  try {
    const user = await userModel.find(req.body);
    res.status(201).json({
      message: "user get successfully",
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      message: "user cannot get",
      success: false,
    });
  }
};
const updateUser = async (req, res) => {
  try {
    const update = await userModel.FindByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.status(201).json({
      message: "user updated successfully",
      success: true,
      data: update,
    });
  } catch (error) {
    res.status(500).json({
      messgae: "user cannot updated",
      success: false,
    });
  }
};
const deleteUser = async (req, res) => {
  try {
    const del = await userModel.FindByIdAndDelete(req.params.id);
    res.status(201).json({
      message: "user deleted successfully",
      success: true,
      data: del,
    });
  } catch (error) {
    res.status(500).json({
      message: "user cannot be deleted",
      success: false,
    });
  }
};
module.exports = { createUser, getUser, updateUser, deleteUser };
