import { DataTypes, Model } from "sequelize";
import sequelize from "../../config/db.js";
import User from "./user.js";

class DoctorAvailability extends Model {}

DoctorAvailability.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    doctorId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    // 1. Specific Date (Optional)
    // Use this if the doctor is only working a special shift on one day
    specificDate: {
      type: DataTypes.DATEONLY, 
      allowNull: true,
    },
    dayOfWeek: {
      type: DataTypes.ENUM("Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"),
      allowNull: true, // Null if it's a specificDate instead
    },
    startTime: {
      type: DataTypes.TIME,
      allowNull: false,
    },
    endTime: {
      type: DataTypes.TIME,
      allowNull: false,
    },
    // 2. Break Times
    // So patients can't book while the doctor is at lunch
    breakStartTime: {
      type: DataTypes.TIME,
      allowNull: true,
    },
    breakEndTime: {
      type: DataTypes.TIME,
      allowNull: true,
    },
    // 3. Slot Management
    // How many minutes does one appointment take?
    slotDuration: {
      type: DataTypes.INTEGER,
      defaultValue: 30, // 30 minutes per patient
    },
    // How many patients can they see in total this day?
    maxPatients: {
      type: DataTypes.INTEGER,
      defaultValue: 10,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    sequelize,
    modelName: "DoctorAvailability",
    tableName: "doctor_availabilities",
  }
);

DoctorAvailability.belongsTo(User, { foreignKey: 'doctorId', as: 'doctor' });

export default DoctorAvailability;