import { Router } from "express";
import { getDashboard } from "./dashboard.controller";
import { authenticateUser } from "../../middleware/auth.middleware";

const router = Router();

router.get(
  "/workspaces/:workspaceId/dashboard",
  authenticateUser,
  getDashboard
);

export default router;