import { Router } from "express";
import { authenticateUser } from "../../middleware/auth.middleware";

import {
    createCommentController,
    getTaskCommentsController,
    updateCommentController,
    deleteCommentController
} from "./comment.controller"

const router = Router();

router.use(authenticateUser);

// Task Comment
router.post("/tasks/:taskId/comments", createCommentController);
router.get("/tasks/:taskId/comments", getTaskCommentsController);

// Indivisual Comment
router.patch("/comments/:commentId", updateCommentController);
router.delete("/comments/:commentId", deleteCommentController);

export default router;