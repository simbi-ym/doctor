import Notification from "../database/models/notification.js";

// Get all notifications for a user
export const getUserNotifications = async (req, res) => {
    try {
        const notifications = await Notification.findAll({
            where: { userId: req.user.id },
            order: [["createdAt", "DESC"]]
        });
        res.status(200).json(notifications);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get single notification
export const getNotification = async (req, res) => {
    try {
        const notification = await Notification.findByPk(req.params.id);
        if (!notification) {
            return res.status(404).json({ message: "Notification not found" });
        }
        if (notification.userId !== req.user.id) {
            return res.status(403).json({ message: "Access denied" });
        }
        res.status(200).json(notification);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Mark notification as read
export const markAsRead = async (req, res) => {
    try {
        const notification = await Notification.findByPk(req.params.id);
        if (!notification) {
            return res.status(404).json({ message: "Notification not found" });
        }
        if (notification.userId !== req.user.id) {
            return res.status(403).json({ message: "Access denied" });
        }
        
        await notification.update({ isRead: true });
        res.status(200).json({ message: "Notification marked as read", notification });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Delete notification
export const deleteNotification = async (req, res) => {
    try {
        const notification = await Notification.findByPk(req.params.id);
        if (!notification) {
            return res.status(404).json({ message: "Notification not found" });
        }
        if (notification.userId !== req.user.id) {
            return res.status(403).json({ message: "Access denied" });
        }
        
        await notification.destroy();
        res.status(200).json({ message: "Notification deleted" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Create notification (admin use)
export const createNotification = async (req, res) => {
    try {
        const { userId, title, message, type } = req.body;
        const notification = await Notification.create({
            userId,
            title,
            message,
            type: type || "info"
        });
        res.status(201).json({ message: "Notification created", notification });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
