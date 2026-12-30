import { FRONTEND_URL } from "./config/env.js";
import express from "express";
import connectDB from "./config/db.js";
import authRoute from "./routes/auth.js";
import cors from "cors";

const app = express();

app.use(cors({ origin: FRONTEND_URL }));

app.use(express.json());

app.use("/api/auth", authRoute);

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Auth service is running on port ${PORT}`);
  connectDB();
});
