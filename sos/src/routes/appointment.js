import express from "express";
import protect from "../middleware/auth.js";
import {
    getAllAppointments,
    getAppointment,
    createAppointment,
    updateAppointment,
    deleteAppointment,
    getDoctorAppointments,
    cancelAppointment,
    approveAppointment
} from "../controller/appointment.js";

const router = express.Router();

// Public routes
router.get("/api/appointments", protect, getAllAppointments);
router.get("/api/appointments/:id", protect, getAppointment);

// Doctor routes
router.post("/api/appointments", protect, createAppointment);
router.get("/api/doctor/appointments", protect, getDoctorAppointments);
router.put("/api/appointments/:id", protect, updateAppointment);
router.put("/api/appointments/:id/cancel", protect, cancelAppointment);
router.put("/api/appointments/:id/approve", protect, approveAppointment);

// Admin routes
router.delete("/api/appointments/:id", protect, deleteAppointment);

export default router;
