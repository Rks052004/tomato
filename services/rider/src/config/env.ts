import dotenv from "dotenv";

dotenv.config();

const required = [
  "PORT",
  "FRONTEND_URL",
  "MONGO_URI",
  "DB_NAME",
  "JWT_SEC",
  "UTILS_SERVICE",
  "REALTIME_SERVICE",
  "RESTAURANT_SERVICE",
  "INTERNAL_SERVICE_KEY",
  "RABBITMQ_URL",
  "RIDER_QUEUE",
  "ORDER_READY_QUEUE",
];

const missing = required.filter((name) => !process.env[name]);

if (missing.length > 0) {
  throw new Error(`Missing environment variables: ${missing.join(", ")}`);
}

// Browsers send the origin without a trailing slash
process.env.FRONTEND_URL = process.env.FRONTEND_URL!.replace(/\/+$/, "");

export const FRONTEND_URL = process.env.FRONTEND_URL;

const numberFromEnv = (name: string, fallback: number) => {
  const value = Number(process.env[name] || fallback);

  if (!Number.isFinite(value) || value < 0) {
    throw new Error(`${name} must be a non-negative number`);
  }

  return value;
};

export const RIDER_SEARCH_RADIUS_M = numberFromEnv("RIDER_SEARCH_RADIUS_M", 500);
