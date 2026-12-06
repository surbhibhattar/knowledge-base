require("dotenv").config();
const express = require("express");
const cors = require("cors");
const authRouter = require("./routes/auth.routes");
const connectDB  = require("./database/connection");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/v1/auth", authRouter);

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Unable to start server");
    process.exit(1);
  }
};

startServer();
