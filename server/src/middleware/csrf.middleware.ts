import { createHash } from "node:crypto";
import { doubleCsrf } from "csrf-csrf";
import type { Request } from "express";

export const csrfCookieName = "teamos.csrf-token";

const getCsrfSecret = (): string => {
  const secret = process.env.CSRF_SECRET;

  if (!secret || secret.length < 64) {
    throw new Error(
      "CSRF_SECRET must contain at least 64 characters"
    );
  }

  return secret;
};

// Bind CSRF token to the current refresh-token session.
const getSessionIdentifier = (req: Request): string => {
  const refreshToken = req.cookies?.refreshToken;

  if (!refreshToken) {
    return "no-refresh-session";
  }

  return createHash("sha256")
    .update(refreshToken, "utf8")
    .digest("hex");
};

const {
  doubleCsrfProtection,
  generateCsrfToken,
  invalidCsrfTokenError,
} = doubleCsrf({
  getSecret: getCsrfSecret,
  getSessionIdentifier,

  cookieName: csrfCookieName,

  cookieOptions: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  },

  ignoredMethods: ["GET", "HEAD", "OPTIONS"],

  getCsrfTokenFromRequest: (req) =>
    req.get("X-CSRF-Token"),
});

export {
  doubleCsrfProtection,
  generateCsrfToken,
  invalidCsrfTokenError,
};