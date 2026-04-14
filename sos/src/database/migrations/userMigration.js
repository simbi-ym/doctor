import sequelize from "../config/db.js";
import User from "../models/user.js";
 


export const createUserTable = async () => {
    await sequelize.authenticate();
    await User.sync({ force: true });
    console.log("User table created successfully.");
}