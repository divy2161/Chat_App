import express from "express";
import dotenv from "dotenv";
import cookieparser from "cookie-parser";
import { connectDB } from "./lib/db.js";
import authRoutes from "./routes/auth.route.js";
import messageRoutes from "./routes/message.route.js";
import cors from "cors";

dotenv.config();
const app = express();

// !Middleware

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true, 
  }),
);

app.use(express.json({ limit: "10mb" }));
app.use(cookieparser());
app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`server is running at ${PORT}`);
  connectDB();
});
