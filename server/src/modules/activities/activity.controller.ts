
import { Request, Response } from "express";
import { getWorkspaceActivities } from "./activity.service";

const getRouteParam = (value: string | string[]): string => {
  return Array.isArray(value) ? value[0] : value;
};

export const getWorkspaceActivitiesController = async (
  req: Request,
  res: Response
) => {
  try {
    const workspaceId = getRouteParam(req.params.workspaceId);
    const userId = res.locals.userId as string;

    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 20;

    const result = await getWorkspaceActivities(
      workspaceId,
      userId,
      page,
      limit
    );

    return res.status(200).json({
      success: true,
      data: result.activities,
      pagination: result.pagination,
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Failed to fetch workspace activities";

    const statusCode =
      message === "Workspace not found or access denied"
        ? 403
        : 400;

    return res.status(statusCode).json({
      success: false,
      message,
    });
  }
};