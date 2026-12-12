import jwt, {
  type JwtPayload,
  type SignOptions,
} from "jsonwebtoken";

import { randomUUID } from "node:crypto";

export interface AuthTokenPayload extends JwtPayload {
  userId: string;
  jti?: string;
}

// Validate environment variables
const getSecret = (key: string): string => {
  const secret = process.env[key];

  if (!secret || secret.length < 32) {
    throw new Error(
      `${key} must be configured with at least 32 characters`
    );
  }

  return secret;
};

const getExpiry = (
  key: string
): SignOptions["expiresIn"] => {
  const expiry = process.env[key];

  if (!expiry) {
    throw new Error(`${key} is missing in environment variables`);
  }

  return expiry as SignOptions["expiresIn"];
};

// Generate Access Token
export const generateAccessToken = (userId: string): string => {
  return jwt.sign(
    { userId },
    getSecret("ACCESS_TOKEN_SECRET"),
    {
      expiresIn: getExpiry("ACCESS_TOKEN_EXPIRES_IN"),
      algorithm: "HS256",
      jwtid: randomUUID(),
    }
  );
};

// Generate Refresh Token
export const generateRefreshToken = (userId: string): string => {
  return jwt.sign(
    { userId },
    getSecret("REFRESH_TOKEN_SECRET"),
    {
      expiresIn: getExpiry("REFRESH_TOKEN_EXPIRES_IN"),
      algorithm: "HS256",
      jwtid: randomUUID(),
    }
  );
};

// Verify Access Token
export const verifyAccessToken = (
  token: string
): AuthTokenPayload => {
  const decoded = jwt.verify(
    token,
    getSecret("ACCESS_TOKEN_SECRET"),
    { algorithms: ["HS256"] }
  );

  if (
    typeof decoded === "string" ||
    typeof decoded.userId !== "string"
  ) {
    throw new Error("Invalid access token");
  }

  return decoded as AuthTokenPayload;
};

// Verify Refresh Token
export const verifyRefreshToken = (
  token: string
): AuthTokenPayload => {
  const decoded = jwt.verify(
    token,
    getSecret("REFRESH_TOKEN_SECRET"),
    { algorithms: ["HS256"] }
  );

  if (
    typeof decoded === "string" ||
    typeof decoded.userId !== "string" ||
    typeof decoded.jti !== "string"
  ) {
    throw new Error("Invalid refresh token");
  }

  return decoded as AuthTokenPayload;
};