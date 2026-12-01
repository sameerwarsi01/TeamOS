
import { Router } from "express";
import { authenticateUser } from "../../middleware/auth.middleware";
import {
  getNotificationsController,
  markNotificationAsReadController,
  markAllNotificationsAsReadController,
  deleteNotificationController,
} from "./notification.controller";

const router = Router();

// GET ALL NOTIFICATIONS
router.get(
  "/workspaces/:workspaceId/notifications",
  authenticateUser,
  getNotificationsController
);

// MARK ALL AS READ
router.patch(
  "/workspaces/:workspaceId/notifications/read-all",
  authenticateUser,
  markAllNotificationsAsReadController
);

// MARK ONE AS READ
router.patch(
  "/workspaces/:workspaceId/notifications/:notificationId/read",
  authenticateUser,
  markNotificationAsReadController
);

// DELETE NOTIFICATION
router.delete(
  "/workspaces/:workspaceId/notifications/:notificationId",
  authenticateUser,
  deleteNotificationController
);

export default router;