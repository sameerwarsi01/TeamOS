import mongoose, { Schema, type Document } from "mongoose";

export type NotificationType = 
|  "task_assigned"
| "task_status_changed"
| "task_comment"
| "workspace_invitation";

export interface INotification extends Document {
    recipientId: mongoose.Types.ObjectId;
    workspaceId: mongoose.Types.ObjectId;
    senderId?: mongoose.Types.ObjectId;
    type: NotificationType;
    title: string;
    message: string;
    entityType?: "task" | "project" | "workspace";
    entityId?: mongoose.Types.ObjectId;
    isRead: boolean;
    readAt?: Date;
}

const notificationSchema = new Schema<INotification>(
    {
        recipientId: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },
        workspaceId: {
            type: Schema.Types.ObjectId,
            ref: "Workspace",
            required: true,
           index: true,
        },
        senderId: {
            type: Schema.Types.ObjectId,
            ref: "User",
        },
        type: {
            type: String,
            enum: [
                "task_assigned",
                "task_status_changed",
                "task_comment",
                "workspace_invitation",
            ],
            required: true,
        },
        title: {
            type: String,
            required: true,
            trim: true,
        },
        message: {
            type: String,
            required: true,
            trim: true,
        },
        entityType: {
            type: String,
            enum: ["task", "project", "workspace"],
        },
        entityId: {
            type: Schema.Types.ObjectId,
        },
        isRead: {
            type: Boolean,
            default: false,
        },
        readAt: {
            type: Date,
        },
    },
    {
        timestamps: true,
    }
);

notificationSchema.index({
    recipientId: 1,
    isRead: 1,
    createdAt: -1,
});

notificationSchema.index({
  workspaceId: 1,
  createdAt: -1,
});

const Notification = mongoose.model<INotification>(
    "Notification",
    notificationSchema
);

export default Notification;