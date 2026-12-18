const express = require("express");
const router = express.Router();
const {
  createUser,
  getUser,
  updateUser,
  deleteUser,
} = require("../controllers/userController");
router.post("/register", createUser);
router.get("/register", getUser);
router.put("/register/:id", updateUser);
router.delete("/register/:id", deleteUser);

module.exports = router;
