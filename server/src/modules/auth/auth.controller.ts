import type { Request, Response } from "express";
import { AuthError } from "./auth.error";
import { ZodError } from "zod";
import { generateCsrfToken } from "../../middleware/csrf.middleware";

import {
  registerSchema,
  loginSchema,
} from "./auth.validation";

import {
  registerUser,
  loginUser,
} from "./auth.service";

import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "../../utils/token";

import {
  createRefreshSession,
  findRefreshSession,
  getRefreshTokenMaxAgeMs,
  revokeActiveRefreshSession,
  revokeRefreshSession,
  rotateRefreshSession,
} from "./refresh-session.service";

// Register Controller
export const registerController = async (
  req: Request,
  res: Response
) => {
  try {
    const validateData = registerSchema.parse(req.body);
    const user = await registerUser(validateData);

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: user,
    });
  } catch (error) {
    if (error instanceof ZodError) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });
    }

    if (error instanceof AuthError) {
      return res.status(error.statusCode).json({
        success: false,
        message: error.message,
      });
    }

    console.error("REGISTER ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// Login Controller
export const loginController = async (
  req: Request,
  res: Response
) => {
  try {
    const validateData = loginSchema.parse(req.body);
    const user = await loginUser(validateData);

    const userId = user._id.toString();

    const accessToken = generateAccessToken(userId);
    const refreshToken = generateRefreshToken(userId);

    await createRefreshSession(userId, refreshToken);

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: getRefreshTokenMaxAgeMs(),
      path: "/",
    });

    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        user,
        accessToken,
      },
    });
  } catch (error) {
    if (error instanceof ZodError) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });
    }

    if (error instanceof AuthError) {
      return res.status(error.statusCode).json({
        success: false,
        message: error.message,
      });
    }

    console.error("LOGIN ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// Refresh Token Controller
export const refreshTokenController = async (
  req: Request,
  res: Response
) => {
  try {
    const refreshToken = req.cookies?.refreshToken;

    if (!refreshToken) {
      return res.status(401).json({
        success: false,
        message: "Refresh token is required",
      });
    }

    const decoded = verifyRefreshToken(refreshToken);
    const session = await findRefreshSession(refreshToken);

    if (
      !session ||
      session.userId.toString() !== decoded.userId
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired refresh session",
      });
    }

  const newAccessToken = generateAccessToken(decoded.userId);
  const newRefreshToken = generateRefreshToken(decoded.userId);

  const rotatedSession = await rotateRefreshSession(
    session._id.toString(),
    decoded.userId,
    newRefreshToken
 );

  if (!rotatedSession) {
    return res.status(401).json({
    success: false,
    message: "Refresh token has already been used or expired",
  });
}

    res.cookie("refreshToken", newRefreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: getRefreshTokenMaxAgeMs(),
      path: "/",
    });

    return res.status(200).json({
      success: true,
      message: "Access token refreshed successfully",
      data: {
        accessToken: newAccessToken,
      },
    });
  } catch (error) {
    console.error("REFRESH TOKEN ERROR:", error);

    return res.status(401).json({
      success: false,
      message: "Invalid or expired refresh token",
    });
  }
};

// Logout Controller
export const logoutController = async (
  req: Request,
  res: Response
) => {
  try {
    const refreshToken = req.cookies?.refreshToken;

    if (refreshToken) {
      const session = await findRefreshSession(refreshToken);

      if (session) {
        await revokeRefreshSession(session._id.toString());
      }
    }

    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    return res.status(200).json({
      success: true,
      message: "Logout successful",
    });
  } catch (error) {
    console.error("LOGOUT ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// Generate CSRF Token
export const csrfTokenController = (
  req: Request,
  res: Response
) => {
  try {
    if (!req.cookies?.refreshToken) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const csrfToken = generateCsrfToken(req, res);

    return res.status(200).json({
      success: true,
      message: "CSRF token generated successfully",
      data: {
        csrfToken,
      },
    });
  } catch (error) {
    console.error("CSRF TOKEN ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to generate CSRF token",
    });
  }
};