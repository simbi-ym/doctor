import { DataTypes,Model} from "sequelize";
import sequelize from "../../config/db.js";

class User extends Model {}

User.init(
  {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        allowNull: false,
        primaryKey: true,

    },
   FullName: {
    type: DataTypes.STRING,
    allowNull: false,

   },
    email: {
    type: DataTypes.STRING,
    allowNull: true,
    unique: true

   },
    phoneNumber: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    gender: {
        type: DataTypes.ENUM("Male", "Female", "Other"),
        allowNull: true,
    },
    dateOfBirth: {
        type: DataTypes.DATEONLY,
        allowNull: true,
    },


    role: {
      type: DataTypes.ENUM("Patient", "Doctor", "Nurse", "Admin", "Receptionist"),
      defaultValue: "Patient",
    },

    profile_image: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    status:{
        type: DataTypes.ENUM("Active", "Inactive","blocked"),
         

    },

    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    
    bloodGroup: {
      type: DataTypes.ENUM("A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"),
      allowNull: true,

    },
    emergencyContactName: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    emergencyContactPhone: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    
    insuranceProvider: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    insurancePolicyNumber: {
      type: DataTypes.STRING,
      allowNull: true,
    },
     
    knownAllergies: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
        currentMedications: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    
    location: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
    },updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
    },
},
 { 
    sequelize,
    modelName: "User",
    tableName: "users",
    timestamps: true,
    underscored: false,
 });
export default User;