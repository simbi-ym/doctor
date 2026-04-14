import Notification from "../models/notification.js";
import { v4 as uuidv4 } from 'uuid';

const seedNotifications = async () => {
    try {
        // Clear old notifications
        await Notification.destroy({ where: {} });

        // Use a real User ID from your database here
        const userId = "550e8400-e29b-41d4-a716-446655440000"; 

        await Notification.bulkCreate([
            {
                id: uuidv4(),
                userId: userId,
                title: "Welcome to the Clinic!",
                message: "Thank you for joining our platform, urban. We are happy to have you!",
                type: "success",
                isRead: true,
                link: "/profile"
            },
            {
                id: uuidv4(),
                userId: userId,
                title: "Appointment Reminder",
                message: "You have an upcoming appointment with Dr. Smith tomorrow at 10:00 AM.",
                type: "warning",
                isRead: false,
                link: "/appointments"
            },
            {
                id: uuidv4(),
                userId: userId,
                title: "Appointment Cancelled",
                message: "Unfortunately, your appointment on Friday has been cancelled by the doctor.",
                type: "error",
                isRead: false,
                link: "/appointments"
            },
            {
                id: uuidv4(),
                userId: userId,
                title: "New Lab Results",
                message: "Your recent blood test results are now available for review.",
                type: "info",
                isRead: false,
                link: "/records"
            }
        ]);

        console.log("✅ Notifications Seeded Successfully!");
    } catch (error) {
        console.error("❌ Notification seeding failed:", error);
    }
};

seedNotifications();