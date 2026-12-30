import dotenv from "dotenv";

dotenv.config();

const required = [
  "PORT",
  "FRONTEND_URL",
  "CLOUD_NAME",
  "CLOUD_API_KEY",
  "CLOUD_SECRET_KEY",
  "RESTAURANT_SERVICE",
  "INTERNAL_SERVICE_KEY",
  "RABBITMQ_URL",
  "PAYMENT_QUEUE",
  "RAZORPAY_KEY_ID",
  "RAZORPAY_KEY_SECRET",
];

const missing = required.filter((name) => !process.env[name]);

if (missing.length > 0) {
  throw new Error(`Missing environment variables: ${missing.join(", ")}`);
}

// Browsers send the origin without a trailing slash
process.env.FRONTEND_URL = process.env.FRONTEND_URL!.replace(/\/+$/, "");

export const FRONTEND_URL = process.env.FRONTEND_URL;
