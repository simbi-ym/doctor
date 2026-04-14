import DoctorAvailability from "../models/doctorAvailability.js";
import { v4 as uuidv4 } from 'uuid';

const seedAvailability = async () => {
    try {
        // Clear old data to start fresh
        await DoctorAvailability.destroy({ where: {} });

        // Imagine these are IDs from your User table for "Dr. Smith"
        const doctorId = "550e8400-e29b-41d4-a716-446655440000"; 

        await DoctorAvailability.bulkCreate([
            {
                id: uuidv4(),
                doctorId: doctorId,
                dayOfWeek: "Monday",
                startTime: "09:00:00",
                endTime: "17:00:00",
                breakStartTime: "12:00:00",
                breakEndTime: "13:00:00",
                slotDuration: 30, // 30 min appointments
                maxPatients: 14,
                isActive: true
            },
            {
                id: uuidv4(),
                doctorId: doctorId,
                dayOfWeek: "Wednesday",
                startTime: "13:00:00",
                endTime: "20:00:00",
                breakStartTime: "16:00:00",
                breakEndTime: "16:30:00",
                slotDuration: 60, // 1 hour appointments
                maxPatients: 6,
                isActive: true
            },
            {
                id: uuidv4(),
                doctorId: doctorId,
                specificDate: "2026-05-20", // A one-time special shift
                startTime: "10:00:00",
                endTime: "14:00:00",
                slotDuration: 15,
                maxPatients: 16,
                isActive: true
            }
        ]);

        console.log("✅ Doctor Availability Seeded!");
    } catch (error) {
        console.error("❌ Seeding failed:", error);
    }
};

seedAvailability();