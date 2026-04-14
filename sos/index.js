import express from "express";
import Sequelize from "./src/config/db.js";
import "dotenv/config";
import userRoutes from "./src/routes/user.js";
import authRoutes from "./src/routes/auth.js";
import appointmentRoutes from "./src/routes/appointment.js";
import notificationRoutes from "./src/routes/notification.js";
import doctorAvailabilityRoutes from "./src/routes/doctorAvailability.js";


const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/", userRoutes);
app.use("/", authRoutes);
app.use("/", appointmentRoutes);
app.use("/", notificationRoutes);
app.use("/", doctorAvailabilityRoutes);

Sequelize.authenticate()
.then(() => Sequelize.sync())
.then(() =>{
    app.listen(PORT,() =>{
        console.log(`server is running on https://localhost:${PORT}`);
        console.log('Your database is runnning successfully☑️');
    });
}).
    catch(
        (err) =>{
            console.error(
                "unable to connect  to the databases:", err);   
            
                    process.exit(1)
            }
        )  ;   