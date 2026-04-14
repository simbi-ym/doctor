import express from "express";
import protect from "../middleware/auth.js";
import {
    getAllAvailabilities,
    getAvailability,
    createAvailability,
    updateAvailability,
    deleteAvailability,
    getMyAvailabilities,
    getDoctorAvailableSlots
} from "../controller/doctorAvailability.js";

const router = express.Router();

// Public routes
router.get("/api/doctor-availabilities", getAllAvailabilities);
router.get("/api/doctor-availabilities/:id", getAvailability);
router.get("/api/doctor-availabilities/slots", getDoctorAvailableSlots);

// Doctor routes
router.post("/api/doctor-availabilities", protect, createAvailability);
router.get("/api/doctor/availabilities", protect, getMyAvailabilities);
router.put("/api/doctor-availabilities/:id", protect, updateAvailability);
router.delete("/api/doctor-availabilities/:id", protect, deleteAvailability);

export default router;
