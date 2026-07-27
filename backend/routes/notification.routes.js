import express from "express";
import { protectRoute } from "../middlware/protectRoute.js";
import {
  deleteNotifications,
  getNotifications,
} from "../controllers/notification.controllers.js";

export const notificationRoutes = express.Router();

notificationRoutes.get("/", protectRoute, getNotifications);
notificationRoutes.delete("/", protectRoute, deleteNotifications);
