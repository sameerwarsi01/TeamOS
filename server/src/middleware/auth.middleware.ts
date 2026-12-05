
import type { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "../utils/token";

export const authenticateUser = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message: "Access token is required",
      });
    }

    const parts = authHeader.trim().split(/\s+/);

    if (
      parts.length !== 2 ||
      parts[0].toLowerCase() !== "bearer" ||
      !parts[1]
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid authorization header format",
      });
    }

    const token = parts[1];

    const decoded = verifyAccessToken(token);

    if (!decoded.userId) {
      return res.status(401).json({
        success: false,
        message: "Invalid access token payload",
      });
    }

    res.locals.userId = decoded.userId;

    return next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired access token",
    });
  }
};