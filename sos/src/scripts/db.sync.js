import sequelize from "../config/db.js";
import "../database/models/index.js";

const syncDatabase = async () => {
    try {
        console.log("Starting database synchronization...");
        await sequelize.authenticate();
        await sequelize.query('SET FOREIGN_KEY_CHECKS = 0');
        await sequelize.sync({ force: true });
        await sequelize.query('SET FOREIGN_KEY_CHECKS = 1');
        console.log("Database synchronized successfully!");
        process.exit(0)
} catch (error) {
        console.error("Database sync error:", error.message);
        process.exit(1)
    }
}
syncDatabase();