import sequelize from "../config/db.js";
import DoctorAvailability from "../models/doctorAvailability.js";
 


export const createDoctorAvailabilityTable = async () => {
    await sequelize.authenticate();
    await DoctorAvailability.sync({ force: true });
    console.log("DoctorAvailability table created successfully.");
}