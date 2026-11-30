import { Router } from "express";
import { authenticateUser } from "../../middleware/auth.middleware";

import {
    getWorkspaceActivitiesController,
} from "./activity.controller";

const router = Router();

router.use(authenticateUser);

// Workspace Activity History
router.get("/workspaces/:workspaceId/activities", getWorkspaceActivitiesController);

export default router;