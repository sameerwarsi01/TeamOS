import type { Request, Response, NextFunction } from "express";
import { getDashboardStats } from "./dashboard.service";

export const getDashboard = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
   const workspaceId = req.params.workspaceId;

    if (typeof workspaceId !== "string") {
        throw new Error("Invalid workspace ID");
    }
    
    const userId = res.locals.userId;

    const dashboard = await getDashboardStats(workspaceId, userId);

    return res.status(200).json({
      success: true,
      data: dashboard,
    });
  } catch (error) {
    next(error);
  }
};