import express from "express";
import authRoutes from "./routes/auth.route.js";
import dotenv from "dotenv";
import { connectDB } from "./lib/db.js";
import cookieparser from "cookie-parser";

dotenv.config();
const app = express();

// !Middleware
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use(cookieparser());

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`server is running at ${PORT}`);
  connectDB();
});
