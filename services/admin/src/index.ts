import { FRONTEND_URL } from "./config/env.js";
import express from "express";
import adminRoutes from "./routes/admin.js";
import cors from "cors";

const app = express();
app.use(cors({ origin: FRONTEND_URL }));
app.use("/api/v1", adminRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Admin Service is running on port ${process.env.PORT}`);
});
