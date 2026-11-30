
import mongoose from "mongoose";
import Activity, {
  ActivityAction,
  ActivityEntityType,
} from "./activity.model";
import WorkspaceMember from "../workspaces/workspace-member.model";

interface CreateActivityInput {
  workspaceId: string;
  userId: string;
  entityType: ActivityEntityType;
  entityId: string;
  action: ActivityAction;
  details?: Record<string, unknown>;
}

const getMembership = async (
  workspaceId: string,
  userId: string
) => {
  if (
    !mongoose.isValidObjectId(workspaceId) ||
    !mongoose.isValidObjectId(userId)
  ) {
    throw new Error("Workspace not found or access denied");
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

export const createActivity = async (
  data: CreateActivityInput
) => {
  if (
    !mongoose.isValidObjectId(data.workspaceId) ||
    !mongoose.isValidObjectId(data.userId) ||
    !mongoose.isValidObjectId(data.entityId)
  ) {
    throw new Error("Invalid activity data");
  }

  const activity = await Activity.create({
    workspaceId: new mongoose.Types.ObjectId(data.workspaceId),
    userId: new mongoose.Types.ObjectId(data.userId),
    entityType: data.entityType,
    entityId: new mongoose.Types.ObjectId(data.entityId),
    action: data.action,
    details: data.details ?? {},
  });

  return activity;
};

export const getWorkspaceActivities = async (
  workspaceId: string,
  userId: string,
  page = 1,
  limit = 20
) => {
  if (!mongoose.isValidObjectId(workspaceId)) {
    throw new Error("Workspace not found or access denied");
  }

  await getMembership(workspaceId, userId);

  const safePage = Math.max(1, page);
  const safeLimit = Math.min(100, Math.max(1, limit));
  const skip = (safePage - 1) * safeLimit;

  const [activities, total] = await Promise.all([
    Activity.find({ workspaceId })
      .populate("userId", "name email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(safeLimit),
    Activity.countDocuments({ workspaceId }),
  ]);

  return {
    activities,
    pagination: {
      total,
      page: safePage,
      limit: safeLimit,
      totalPages: Math.ceil(total / safeLimit),
    },
  };
};