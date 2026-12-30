import { JWT_EXPIRES_IN } from "../config/env.js";
import User from "../model/User.js";
import jwt from "jsonwebtoken";
import TryCatch from "../middlewares/trycatch.js";
import { AuthenticatedRequest } from "../middlewares/isAuth.js";
import { oauth2client } from "../config/googleConfig.js";
import axios from "axios";

export const loginUser = TryCatch(async (req, res) => {
  const { code } = req.body;

  console.log("========== LOGIN START ==========");
  console.log("RECEIVED CODE:", code);

  if (!code) {
    return res.status(400).json({
      message: "Authorization code is required",
    });
  }

  // Exchange auth code for tokens
  const googleRes = await oauth2client.getToken(code);

  console.log("GOOGLE TOKEN RESPONSE:");
  console.log(googleRes.tokens);

  if (!googleRes.tokens) {
    return res.status(400).json({
      message: "No Google tokens received",
    });
  }

  if (!googleRes.tokens.access_token) {
    return res.status(400).json({
      message: "Google access token missing",
    });
  }

  oauth2client.setCredentials(googleRes.tokens);

  console.log("FETCHING GOOGLE USER INFO...");

  // Fetch Google user data
  const userRes = await axios.get(
    `https://www.googleapis.com/oauth2/v1/userinfo?alt=json&access_token=${googleRes.tokens.access_token}`
  );

  console.log("GOOGLE USER DATA:");
  console.log(userRes.data);

  const { email, name, picture } = userRes.data;

  if (!email) {
    return res.status(400).json({
      message: "Google email not found",
    });
  }

  // Find existing user
  let user = await User.findOne({ email });

  console.log("EXISTING USER:", user);

  // Create new user if not exists
  if (!user) {
    console.log("CREATING NEW USER...");

    user = await User.create({
      name,
      email,
      image: picture,
    });

    console.log("NEW USER CREATED:", user);
  }

  // Generate JWT token
  const token = jwt.sign(
    { user },
    process.env.JWT_SEC as string,
    {
      expiresIn: JWT_EXPIRES_IN,
    }
  );

  console.log("JWT TOKEN GENERATED");
  console.log("========== LOGIN SUCCESS ==========");

  return res.status(200).json({
    message: "Logged Success",
    token,
    user,
  });
});

const allowedRoles = ["customer", "rider", "seller"] as const;

type Role = (typeof allowedRoles)[number];

export const addUserRole = TryCatch(
  async (req: AuthenticatedRequest, res) => {
    if (!req.user?._id) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const { role } = req.body as { role: Role };

    if (!allowedRoles.includes(role)) {
      return res.status(400).json({
        message: "Invalid role",
      });
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { role },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const token = jwt.sign(
      { user },
      process.env.JWT_SEC as string,
      {
        expiresIn: JWT_EXPIRES_IN,
      }
    );

    return res.json({
      user,
      token,
    });
  }
);

export const myProfile = TryCatch(
  async (req: AuthenticatedRequest, res) => {
    if (!req.user) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    return res.json(req.user);
  }
);