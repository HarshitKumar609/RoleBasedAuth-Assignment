import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectToDatabase from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import productRoute from "./routes/productRoute.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/v1/auth", userRoutes);
app.use("/api/v1/products", productRoute);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, async () => {
  await connectToDatabase();
  console.log("Database connected");
  console.log(`Server is running on port ${PORT}`);
  console.log("http://localhost:" + PORT);
});
