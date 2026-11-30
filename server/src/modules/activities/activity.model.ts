
import mongoose, { Schema, Document } from "mongoose";

export type ActivityEntityType =
  | "task"
  | "project"
  | "comment"
  | "workspace"
  | "member";

export type ActivityAction =
  | "created"
  | "updated"
  | "deleted"
  | "status_changed"
  | "assigned"
  | "comment_added"
  | "role_changed"
  | "member_removed";

export interface IActivity extends Document {
  workspaceId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  entityType: ActivityEntityType;
  entityId: mongoose.Types.ObjectId;
  action: ActivityAction;
  details?: Record<string, unknown>;
}

const activitySchema = new Schema<IActivity>(
  {
    workspaceId: {
      type: Schema.Types.ObjectId,
      ref: "Workspace",
      required: true,
      index: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    entityType: {
      type: String,
      enum: [
        "task",
        "project",
        "comment",
        "workspace",
        "member",
      ],
      required: true,
    },
    entityId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    action: {
      type: String,
      enum: [
        "created",
        "updated",
        "deleted",
        "status_changed",
        "assigned",
        "comment_added",
        "role_changed",
        "member_removed",
      ],
      required: true,
    },
    details: {
      type: Schema.Types.Mixed,
      default: {},
    },
  },
  {
    timestamps: true,
  }
);

activitySchema.index({
  workspaceId: 1,
  createdAt: -1,
});

activitySchema.index({
  entityType: 1,
  entityId: 1,
  createdAt: -1,
});

const Activity = mongoose.model<IActivity>(
  "Activity",
  activitySchema
);

export default Activity;