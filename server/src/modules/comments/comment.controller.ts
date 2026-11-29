
import { Request, Response, NextFunction } from "express";
import {
  createComment,
  getTaskComments,
  updateComment,
  deleteComment,
} from "./comment.service";
import {
  createCommentSchema,
  updateCommentSchema,
} from "./comment.validation";


const getRouteParam = (value: string | string[]): string => {
  return Array.isArray(value) ? value[0] : value;
};

export const createCommentController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = res.locals.userId as string;
    const taskId = getRouteParam(req.params.taskId);

    const validatedData = createCommentSchema.parse(req.body);

    const comment = await createComment(
      taskId,
      userId,
      validatedData
    );

    res.status(201).json({
      success: true,
      message: "Comment created successfully",
      data: comment,
    });
  } catch (error) {
    next(error);
  }
};

export const getTaskCommentsController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = res.locals.userId as string;
    const taskId = getRouteParam(req.params.taskId);

    const comments = await getTaskComments(taskId, userId);

    res.status(200).json({
      success: true,
      data: comments,
    });
  } catch (error) {
    next(error);
  }
};

export const updateCommentController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = res.locals.userId as string;
    const commentId = getRouteParam(req.params.commentId);

    const validatedData = updateCommentSchema.parse(req.body);

    const comment = await updateComment(
      commentId,
      userId,
      validatedData
    );

    res.status(200).json({
      success: true,
      message: "Comment updated successfully",
      data: comment,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteCommentController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = res.locals.userId as string;
    const commentId = getRouteParam(req.params.commentId);

    const result = await deleteComment(commentId, userId);

    res.status(200).json({
      success: true,
      message: "Comment deleted successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};