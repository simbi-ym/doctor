import sequelize from "../config/db.js";
import Notification from "../models/notification.js";
 


export const createNotificationTable = async () => {
    await sequelize.authenticate();
    await Notification.sync({ force: true });
    console.log("Notification table created successfully.");
}