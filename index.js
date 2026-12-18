const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const app = express();
const port = process.env.PORT;
const { connectDB } = require("./config/db");
const router = require("./routes/userRouter");
const loginRoutes = require("./routes/loginRouter");
const productRouter = require("./routes/productRoutes");

const cors = require("cors");
connectDB();

app.use(cors());
app.use(express.json());
app.use("/api/user", router);
app.use("/api/user", loginRoutes);
app.use("/api/products", productRouter);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
