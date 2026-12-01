
import type { Request, Response } from "express";
import {
  createNotification,
  getNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  deleteNotification,
} from "./notification.service";
import {
  getNotificationsSchema,
  notificationIdSchema,
} from "./notification.validation";

const getRouteParam = (value: string | string[] | undefined) => {
  return Array.isArray(value) ? value[0] : value;
};

// GET NOTIFICATIONS
export const getNotificationsController = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = res.locals.userId;
    const workspaceId = getRouteParam(req.params.workspaceId);

    const query = getNotificationsSchema.parse(req.query);

    const result = await getNotifications(
      userId,
      workspaceId!,
      query.page,
      query.limit
    );

    return res.status(200).json({
      success: true,
      data: result.notifications,
      unreadCount: result.unreadCount,
      pagination: result.pagination,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch notifications";

    return res.status(400).json({
      success: false,
      message,
    });
  }
};

// MARK ONE NOTIFICATION AS READ
export const markNotificationAsReadController = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = res.locals.userId;
    const workspaceId = getRouteParam(req.params.workspaceId);
    const notificationId = getRouteParam(req.params.notificationId);

    notificationIdSchema.parse({ notificationId });

    const notification = await markNotificationAsRead(
      notificationId!,
      userId,
      workspaceId!
    );

    return res.status(200).json({
      success: true,
      message: "Notification marked as read",
      data: notification,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to update notification";

    return res.status(400).json({
      success: false,
      message,
    });
  }
};

// MARK ALL NOTIFICATIONS AS READ
export const markAllNotificationsAsReadController = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = res.locals.userId;
    const workspaceId = getRouteParam(req.params.workspaceId);

    const result = await markAllNotificationsAsRead(
      userId,
      workspaceId!
    );

    return res.status(200).json({
      success: true,
      message: "All notifications marked as read",
      data: result,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to update notifications";

    return res.status(400).json({
      success: false,
      message,
    });
  }
};

// DELETE NOTIFICATION
export const deleteNotificationController = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = res.locals.userId;
    const workspaceId = getRouteParam(req.params.workspaceId);
    const notificationId = getRouteParam(req.params.notificationId);

    notificationIdSchema.parse({ notificationId });

    const result = await deleteNotification(
      notificationId!,
      userId,
      workspaceId!
    );

    return res.status(200).json({
      success: true,
      message: "Notification deleted successfully",
      data: result,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to delete notification";

    return res.status(400).json({
      success: false,
      message,
    });
  }
};