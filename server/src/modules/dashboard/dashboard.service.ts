import mongoose from "mongoose";
import Project from "../projects/project.model";
import Task from "../tasks/task.model";
import Activity from "../activities/activity.model";
import WorkspaceMember from "../workspaces/workspace-member.model";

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
        const error = new Error("Workspace not found or access denied") as Error & {
        statusCode: number;
    };

  error.statusCode = 403;
  throw error;
}

    return membership;
}

export const getDashboardStats = async (
  workspaceId: string,
  userId: string
) => {
  await getMembership(workspaceId, userId);

  const workspaceObjectId = new mongoose.Types.ObjectId(workspaceId);
  const now = new Date();

  const [
    totalProjects,
    totalTasks,
    completedTasks,
    todoTasks,
    inProgressTasks,
    inReviewTasks,
    overdueTasks,
    recentActivities,
  ] = await Promise.all([
    Project.countDocuments({ workspaceId: workspaceObjectId }),

    Task.countDocuments({ workspaceId: workspaceObjectId }),

    Task.countDocuments({
      workspaceId: workspaceObjectId,
      status: "completed",
    }),

    Task.countDocuments({
      workspaceId: workspaceObjectId,
      status: "todo",
    }),

    Task.countDocuments({
      workspaceId: workspaceObjectId,
      status: "in-progress",
    }),

    Task.countDocuments({
      workspaceId: workspaceObjectId,
      status: "in-review",
    }),

    Task.countDocuments({
      workspaceId: workspaceObjectId,
      status: { $ne: "completed" },
      dueDate: { $lt: now, $ne: null },
    }),

    Activity.find({ workspaceId: workspaceObjectId })
      .populate("userId", "name email")
      .sort({ createdAt: -1 })
      .limit(5),
  ]);

  const pendingTasks = todoTasks + inProgressTasks + inReviewTasks;

  return {
    overview: {
      totalProjects,
      totalTasks,
      completedTasks,
      pendingTasks,
      overdueTasks,
    },
    tasksByStatus: {
      todo: todoTasks,
      inProgress: inProgressTasks,
      inReview: inReviewTasks,
      completed: completedTasks,
    },
    recentActivities,
  };
};