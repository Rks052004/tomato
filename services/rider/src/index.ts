import { FRONTEND_URL } from "./config/env.js";
import express from "express";
import connectDB from "./config/db.js";
import cors from "cors";
import riderRoutes from "./routes/rider.js";
import { connectRabbitMQ } from "./config/rabbitmq.js";
import { startOrderReadyConsumer } from "./config/orderReady.consumer.js";

await connectRabbitMQ();
startOrderReadyConsumer();

const app = express();
app.use(express.json());
app.use(cors({ origin: FRONTEND_URL }));

app.use("/api/rider", riderRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Rider service is running on port ${process.env.PORT}`);
  connectDB();
});
