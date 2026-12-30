import dotenv from "dotenv";

dotenv.config();

const required = [
  "PORT",
  "FRONTEND_URL",
  "MONGO_URI",
  "DB_NAME",
  "JWT_SEC",
  "GOOGLE_CLIENT_ID",
  "GOOGLE_CLIENT_SECRET",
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
