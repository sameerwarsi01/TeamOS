
import mongoose from "mongoose";
import Notification from "./notification.model";
import WorkspaceMember from "../workspaces/workspace-member.model";

const getMembership = async (
  workspaceId: string,
  userId: string
) => {
  if (
    !mongoose.isValidObjectId(workspaceId) ||
    !mongoose.isValidObjectId(userId)
  ) {
    throw new Error("Invalid workspace or user ID");
  }

  const membership = await WorkspaceMember.findOne({
    workspaceId: new mongoose.Types.ObjectId(workspaceId),
    userId: new mongoose.Types.ObjectId(userId),
  });

  if (!membership) {
    throw new Error("Workspace not found or access denied");
  }

  return membership;
};

// CREATE NOTIFICATION
export const createNotification = async (data: {
  recipientId: string;
  workspaceId: string;
  senderId?: string;
  type:
    | "task_assigned"
    | "task_status_changed"
    | "task_comment"
    | "workspace_invitation";
  title: string;
  message: string;
  entityType?: "task" | "project" | "workspace";
  entityId?: string;
}) => {
  if (
    !mongoose.isValidObjectId(data.recipientId) ||
    !mongoose.isValidObjectId(data.workspaceId) ||
    (data.senderId && !mongoose.isValidObjectId(data.senderId)) ||
    (data.entityId && !mongoose.isValidObjectId(data.entityId))
  ) {
    throw new Error("Invalid notification data");
  }

  await getMembership(data.workspaceId, data.recipientId);

  return Notification.create({
    ...data,
    recipientId: new mongoose.Types.ObjectId(data.recipientId),
    workspaceId: new mongoose.Types.ObjectId(data.workspaceId),
    senderId: data.senderId
      ? new mongoose.Types.ObjectId(data.senderId)
      : undefined,
    entityId: data.entityId
      ? new mongoose.Types.ObjectId(data.entityId)
      : undefined,
  });
};

// GET USER NOTIFICATIONS
export const getNotifications = async (
  userId: string,
  workspaceId: string,
  page = 1,
  limit = 20
) => {
  await getMembership(workspaceId, userId);

  const currentPage = Math.max(1, page);
  const currentLimit = Math.min(100, Math.max(1, limit));

  const filter = {
    recipientId: new mongoose.Types.ObjectId(userId),
    workspaceId: new mongoose.Types.ObjectId(workspaceId),
  };

  const [notifications, total, unreadCount] = await Promise.all([
    Notification.find(filter)
      .populate("senderId", "name email")
      .sort({ createdAt: -1 })
      .skip((currentPage - 1) * currentLimit)
      .limit(currentLimit),

    Notification.countDocuments(filter),

    Notification.countDocuments({
      ...filter,
      isRead: false,
    }),
  ]);

  return {
    notifications,
    unreadCount,
    pagination: {
      total,
      page: currentPage,
      limit: currentLimit,
      totalPages: Math.ceil(total / currentLimit),
    },
  };
};

// Mark as Read
export const markNotificationAsRead = async (
  notificationId: string,
  userId: string,
  workspaceId: string
) => {
  if (!mongoose.isValidObjectId(notificationId)) {
    throw new Error("Notification not found");
  }

  await getMembership(workspaceId, userId);

  const notification = await Notification.findOneAndUpdate(
    {
      _id: new mongoose.Types.ObjectId(notificationId),
      recipientId: new mongoose.Types.ObjectId(userId),
      workspaceId: new mongoose.Types.ObjectId(workspaceId),
    },
    {
      $set: {
        isRead: true,
        readAt: new Date(),
      },
    },
    { new: true }
  );

  if (!notification) {
    throw new Error("Notification not found");
  }

  return notification;
};

// Mark All Notification as Read
export const markAllNotificationsAsRead = async (
  userId: string,
  workspaceId: string
) => {
  await getMembership(workspaceId, userId);

  const result = await Notification.updateMany(
    {
      recipientId: new mongoose.Types.ObjectId(userId),
      workspaceId: new mongoose.Types.ObjectId(workspaceId),
      isRead: false,
    },
    {
      $set: {
        isRead: true,
        readAt: new Date(),
      },
    }
  );

  return {
    modifiedCount: result.modifiedCount,
  };
};

// Delete Notification
export const deleteNotification = async (
  notificationId: string,
  userId: string,
  workspaceId: string
) => {
  if (!mongoose.isValidObjectId(notificationId)) {
    throw new Error("Notification not found");
  }

  await getMembership(workspaceId, userId);

  const notification = await Notification.findOneAndDelete({
    _id: new mongoose.Types.ObjectId(notificationId),
    recipientId: new mongoose.Types.ObjectId(userId),
    workspaceId: new mongoose.Types.ObjectId(workspaceId),
  });

  if (!notification) {
    throw new Error("Notification not found");
  }

  return {
    notificationId: notification._id,
  };
};