import { createHash } from "node:crypto";
import mongoose from "mongoose";
import RefreshSession from "./refresh-session.model";

// Calculate Refresh Token Expiry Date
const calculateRefreshTokenMaxAgeMs = (): number => {
  const expiry = process.env.REFRESH_TOKEN_EXPIRES_IN;

  if (!expiry) {
    throw new Error("REFRESH_TOKEN_EXPIRES_IN is missing");
  }

  const match = expiry.match(/^(\d+)([smhd])$/);

  if (!match) {
    throw new Error("Invalid REFRESH_TOKEN_EXPIRES_IN format");
  }

  const value = Number(match[1]);
  const unit = match[2];

  const multipliers: Record<string, number> = {
    s: 1000,
    m: 60 * 1000,
    h: 60 * 60 * 1000,
    d: 24 * 60 * 60 * 1000,
  };

  return value * multipliers[unit];
};

export const getRefreshTokenMaxAgeMs = () => {
  return calculateRefreshTokenMaxAgeMs();
};

const getRefreshTokenExpiryDate = (): Date => {
  return new Date(Date.now() + calculateRefreshTokenMaxAgeMs());
};

// Hash Refresh Token
export const hashRefreshToken = (token: string): string => {
  return createHash("sha256")
    .update(token, "utf8")
    .digest("hex");
};

// Create Refresh Session
export const createRefreshSession = async (
  userId: string,
  refreshToken: string
) => {
  const refreshTokenHash = hashRefreshToken(refreshToken);

  const expiresAt = getRefreshTokenExpiryDate();

  const session = await RefreshSession.create({
    userId: new mongoose.Types.ObjectId(userId),
    refreshTokenHash,
    expiresAt,
  });

  return session;
};

// Find Refresh Session
export const findRefreshSession = async (refreshToken: string) => {
  const refreshTokenHash = hashRefreshToken(refreshToken);

  const session = await RefreshSession.findOne({
    refreshTokenHash,
    revokedAt: null,
    expiresAt: { $gt: new Date() },
  }).select("+refreshTokenHash");

  return session;
};

// Revoke Refresh Session
export const revokeRefreshSession = async (sessionId: string) => {
  const session = await RefreshSession.findByIdAndUpdate(
    sessionId,
    { revokedAt: new Date() },
    { returnDocument: "after" }
  );

  return session;
};

// Atomically revoke an active refresh session
export const revokeActiveRefreshSession = async (
  sessionId: string
) => {
  const session = await RefreshSession.findOneAndUpdate(
    {
      _id: new mongoose.Types.ObjectId(sessionId),
      revokedAt: null,
      expiresAt: { $gt: new Date() },
    },
    {
      $set: { revokedAt: new Date() },
    },
    {
      returnDocument: "after",
    }
  );

  return session;
};


// Atomically rotate an active refresh session
export const rotateRefreshSession = async (
  oldSessionId: string,
  userId: string,
  newRefreshToken: string
) => {
  const mongoSession = await mongoose.startSession();

  try {
    let newSession = null;

    await mongoSession.withTransaction(async () => {
      // 1. Revoke the existing active session
      const revokedSession = await RefreshSession.findOneAndUpdate(
        {
          _id: new mongoose.Types.ObjectId(oldSessionId),
          userId: new mongoose.Types.ObjectId(userId),
          revokedAt: null,
          expiresAt: { $gt: new Date() },
        },
        {
          $set: { revokedAt: new Date() },
        },
        {
          returnDocument: "after",
          session: mongoSession,
        }
      );

      // Session was already revoked or expired
      if (!revokedSession) {
        newSession = null;
        return;
      }

      // 2. Hash the new refresh token
      const refreshTokenHash = hashRefreshToken(newRefreshToken);

      // 3. Create the new session in the same transaction
      const expiresAt = getRefreshTokenExpiryDate();

      const createdSessions = await RefreshSession.create(
        [
          {
            userId: new mongoose.Types.ObjectId(userId),
            refreshTokenHash,
            expiresAt,
          },
        ],
        { session: mongoSession }
      );

      newSession = createdSessions[0];
    });

    return newSession;
  } finally {
    await mongoSession.endSession();
  }
};