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
  "INTERNAL_SERVICE_KEY",
  "RABBITMQ_URL",
  "PAYMENT_QUEUE",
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

export const JWT_EXPIRES_IN = (process.env.JWT_EXPIRES_IN ||
  "15d") as `${number}d`;

const numberFromEnv = (name: string, fallback: number) => {
  const value = Number(process.env[name] || fallback);

  if (!Number.isFinite(value) || value < 0) {
    throw new Error(`${name} must be a non-negative number`);
  }

  return value;
};

export const DELIVERY_FEE = numberFromEnv("DELIVERY_FEE", 49);
export const FREE_DELIVERY_THRESHOLD = numberFromEnv("FREE_DELIVERY_THRESHOLD", 250);
export const PLATFORM_FEE = numberFromEnv("PLATFORM_FEE", 7);
export const RIDER_RATE_PER_KM = numberFromEnv("RIDER_RATE_PER_KM", 17);
export const SEARCH_RADIUS_M = numberFromEnv("SEARCH_RADIUS_M", 5000);
