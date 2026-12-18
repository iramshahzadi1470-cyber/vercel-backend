const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const userModel = require("../models/userSchema");
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const login = await userModel.findOne({ email });
    if (!login) {
      return res.status(404).json({
        message: "Please register first.user not found",
        success: false,
      });
    }
    const isMatch = await bcrypt.compare(password, login.password);
    if (!isMatch) {
      return res.status(401).json({
        message: "Incorrect email or password",
        success: false,
      });
    }
    const token = jwt.sign(
      {
        id: login._id,
        role: login.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );
    return res.status(200).json({
      message: "Login successful",
      success: true,
      token: token,
      role: login.role,
    });
  } catch (error) {
    res.status(500).json({
      message: "server error",
      success: false,
    });
  }
};
module.exports = loginUser;
