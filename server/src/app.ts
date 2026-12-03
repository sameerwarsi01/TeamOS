
import express, { Request, Response } from "express";
import cookieParser from "cookie-parser";

import authRoutes from "./modules/auth/auth.routes";
import userRoutes from "./modules/users/user.routes";
import workspaceRoutes from "./modules/workspaces/workspace.routes";
import ProjectRoutes from "./modules/projects/project.routes";
import taskRoutes from "./modules/tasks/task.routes";
import commentRoutes from "./modules/comments/comment.routes";
import activeRoutes from "./modules/activities/activity.routes";
import notificationRoutes from "./modules/notifications/notification.routes";
import dashboardRoutes from "./modules/dashboard/dashboard.routes";

const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Health Check
app.get("/api/health", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "TeamOS API is running",
  });
});

// API Routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/workspaces", workspaceRoutes);
app.use("/api/v1", ProjectRoutes);
app.use("/api/v1", taskRoutes);
app.use("/api/v1", commentRoutes);
app.use("/api/v1", activeRoutes);
app.use("/api/v1", notificationRoutes);
app.use("/api/v1", dashboardRoutes);

// Global Error Handler
app.use(
  (
    err: Error & { statusCode?: number },
    req: Request,
    res: Response,
    next: express.NextFunction
  ) => {
    const statusCode = err.statusCode || 500;

    return res.status(statusCode).json({
      success: false,
      message: err.message || "Internal Server Error",
    });
  }
);

export default app;