import express from "express";
import protect from "../middleware/auth.js";
import {
    getUserNotifications,
    getNotification,
    markAsRead,
    deleteNotification,
    createNotification
} from "../controller/notification.js";

const router = express.Router();

// User routes
router.get("/api/notifications", protect, getUserNotifications);
router.get("/api/notifications/:id", protect, getNotification);
router.put("/api/notifications/:id/read", protect, markAsRead);
router.delete("/api/notifications/:id", protect, deleteNotification);

// Admin routes
router.post("/api/notifications", protect, createNotification);

export default router;
