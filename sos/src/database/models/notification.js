import { DataTypes, Model } from "sequelize";
import sequelize from "../../config/db.js";
import User from "./user.js";

class Notification extends Model {}

Notification.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false, // Example: "Appointment Approved"
    },
    message: {
      type: DataTypes.TEXT,
      allowNull: false, // Example: "Dr. Smith confirmed your visit for Monday."
    },
    type: {
      // Helps you show different icons (Blue for info, Red for alerts)
      type: DataTypes.ENUM("info", "success", "warning", "error"),
      defaultValue: "info",
    },
    isRead: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    link: {
      type: DataTypes.STRING, 
      allowNull: true, // Example: "/appointments/123" (where to go when clicked)
    },
  },
  {
    sequelize,
    modelName: "Notification",
    tableName: "notifications",
    timestamps: true, // This automatically gives you "createdAt" (the notification time)
  }
);

// Link to the user
Notification.belongsTo(User, { foreignKey: 'userId', as: 'user' });

export default Notification;