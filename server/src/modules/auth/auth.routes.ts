import { Router } from "express";

import {
  authLimiter,
  registerLimiter,
} from "../../middleware/rate-limit.middleware";

import {
    registerController,
    loginController,
    refreshTokenController,
    logoutController,
} from "./auth.controller";

const router = Router();

// Register route
router.post("/register", registerLimiter, registerController);

// Login route
router.post("/login", authLimiter, loginController);

// Refresh Token Route
router.post("/refresh", refreshTokenController);

// Logout Route
router.post("/logout", logoutController);

export default router;