import sequelize from "../config/db.js";
import Appointment from "../models/appointment.js";
 


export const createAppointmentTable = async () => {
    await sequelize.authenticate();
    await Appointment.sync({ force: true });
    console.log("Appointment table created successfully.");
}