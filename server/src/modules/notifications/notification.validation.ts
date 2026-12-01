
import { z } from "zod";

export const getNotificationsSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export const notificationIdSchema = z.object({
  notificationId: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid notification ID"),
});

export type GetNotificationsInput = z.infer<
  typeof getNotificationsSchema
>;