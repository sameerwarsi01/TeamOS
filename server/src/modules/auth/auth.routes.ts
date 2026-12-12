import { Router } from "express";
import { doubleCsrfProtection } from "../../middleware/csrf.middleware";

import {
  authLimiter,
  registerLimiter,
} from "../../middleware/rate-limit.middleware";

import {
    registerController,
    loginController,
    refreshTokenController,
    logoutController,
    csrfTokenController,
} from "./auth.controller";

const router = Router();

router.get("/csrf-token", csrfTokenController);

// Register route
router.post("/register", registerLimiter, registerController);

// Login route
router.post("/login", authLimiter, loginController);

// Refresh Token Route
router.post("/refresh", doubleCsrfProtection, refreshTokenController);

// Logout Route
router.post("/logout", doubleCsrfProtection, logoutController);

export default router;