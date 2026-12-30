import dotenv from "dotenv";

dotenv.config();

const required = [
  "PORT",
  "FRONTEND_URL",
  "JWT_SEC",
  "INTERNAL_SERVICE_KEY",
];

const missing = required.filter((name) => !process.env[name]);

if (missing.length > 0) {
  throw new Error(`Missing environment variables: ${missing.join(", ")}`);
}

// Browsers send the origin without a trailing slash
process.env.FRONTEND_URL = process.env.FRONTEND_URL!.replace(/\/+$/, "");

export const FRONTEND_URL = process.env.FRONTEND_URL;
