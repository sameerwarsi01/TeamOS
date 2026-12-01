import mongoose from "mongoose";
import Comment from "./comment.model";
import Task from "../tasks/task.model";
import WorkspaceMember from "../workspaces/workspace-member.model";
import { createNotification } from "../notifications/notification.service";

import {
  CreateCommentInput,
  UpdateCommentInput,
} from "./comment.validation";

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

export const createComment = async (
  taskId: string,
  userId: string,
  data: CreateCommentInput
) => {
  if (!mongoose.isValidObjectId(taskId)) {
    throw new Error("Task not found");
  }

  const task = await Task.findById(taskId);

  if (!task) {
    throw new Error("Task not found");
  }

  await getMembership(task.workspaceId.toString(), userId);

  const comment = await Comment.create({
    workspaceId: task.workspaceId,
    taskId: task._id,
    userId: new mongoose.Types.ObjectId(userId),
    content: data.content,
  });

  // Notify assigned user and task creator
  const recipients = new Set<string>();

  if (task.assignedTo) {
    recipients.add(task.assignedTo.toString());
  }

  recipients.add(task.createdBy.toString());

  // Don't notify the comment author
  recipients.delete(userId);

  for (const recipientId of recipients) {
    await createNotification({
      recipientId,
      workspaceId: task.workspaceId.toString(),
      senderId: userId,
      type: "task_comment",
      title: "New Task Comment",
      message: `A new comment was added to task "${task.title}".`,
      entityType: "task",
      entityId: task._id.toString(),
    });
  }

  return comment;
};

export const getTaskComments = async (
  taskId: string,
  userId: string
) => {
  if (!mongoose.isValidObjectId(taskId)) {
    throw new Error("Task not found");
  }

  const task = await Task.findById(taskId);

  if (!task) {
    throw new Error("Task not found");
  }

  await getMembership(task.workspaceId.toString(), userId);

  const comments = await Comment.find({ taskId })
    .populate("userId", "name email")
    .sort({ createdAt: 1 });

  return comments;
};

export const updateComment = async (
  commentId: string,
  userId: string,
  data: UpdateCommentInput
) => {
  if (!mongoose.isValidObjectId(commentId)) {
    throw new Error("Comment not found");
  }

  const comment = await Comment.findById(commentId);

  if (!comment) {
    throw new Error("Comment not found");
  }

  await getMembership(comment.workspaceId.toString(), userId);

  if (comment.userId.toString() !== userId) {
    throw new Error("You can only edit your own comments");
  }

  comment.content = data.content;
  await comment.save();

  return comment.populate("userId", "name email");
};

export const deleteComment = async (
  commentId: string,
  userId: string
) => {
  if (!mongoose.isValidObjectId(commentId)) {
    throw new Error("Comment not found");
  }

  const comment = await Comment.findById(commentId);

  if (!comment) {
    throw new Error("Comment not found");
  }

  await getMembership(comment.workspaceId.toString(), userId);

  if (comment.userId.toString() !== userId) {
    throw new Error("You can only delete your own comments");
  }

  await Comment.deleteOne({ _id: comment._id });

  return { commentId: comment._id };
}; 