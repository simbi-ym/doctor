import { DataTypes,Model} from "sequelize";
import sequelize from "../../config/db.js";
import User from "./user.js";
 


class Appointment extends Model {}

Appointment.init(
  {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        allowNull: false,
        primaryKey: true, 
    },
    patientId: {
        type: DataTypes.UUID,
        allowNull: false,
    },
    doctorId: {
        type: DataTypes.UUID,
        allowNull: false,
    },
    appointmentDate:{
        type: DataTypes.DATE,
        allowNull: false,
    },
    appointmentTime:{
        type: DataTypes.TIME,
        allowNull: false,
    },

    status:{
        type: DataTypes.ENUM("pending","approved","rejected","completed","cancelled")
    },

    createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
    },
    
    updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
    },
    
    reason:{
        type: DataTypes.STRING,
        allowNull: false,
    },

    doctorNotes:{
        type: DataTypes.TEXT,
        allowNull: true,
    },

    location:{
        type: DataTypes.STRING,
        allowNull: false,
    },

    startTime:{
        type: DataTypes.DATE,
        allowNull: true,
    },

    endTime:{
        type: DataTypes.DATE,
        allowNull: true,
    },

    duration:{
        type: DataTypes.INTEGER,
        allowNull: true,
    },

    approvedBY:{
        type: DataTypes.UUID,
        allowNull: true,
    },
    
    approvedAt:{
        type: DataTypes.DATE,
        allowNull: true,
    },

    cancelledBy:{
        type: DataTypes.UUID,
        allowNull: true,
    },

    cancelledAt:{
        type: DataTypes.STRING,
        allowNull: true,
    },

    cancellationReason:{
        type: DataTypes.STRING,
        allowNull: true,
    },

},
    {
    sequelize,
    modelName: "Appointment",
    tableName: "appointments",
    timestamps: true,
    });

    // Relationships will be defined after all models are created
    Appointment.belongsTo(User, { as: 'Patient', foreignKey: 'patientId' });
    Appointment.belongsTo(User, { as: 'Doctor', foreignKey: 'doctorId' });

    Appointment.belongsTo(User, { as: 'Approver', foreignKey: 'approvedBY' });
    Appointment.belongsTo(User, { as: 'Canceller', foreignKey: 'cancelledBy' });

export default Appointment;




    





