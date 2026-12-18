const mongoose = require("mongoose");
const connectDB = () => {
  mongoose
    .connect(process.env.MONGODB_URL)
    .then(() => {
      console.log("mongoDb is connected");
    })
    .catch((error) => {
      console.log("mongoDb is giving error", error);
    });
};
module.exports = { connectDB };
