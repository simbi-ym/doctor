 import Appointment from "../models/appointment.js";
import User from "../models/user.js"; // You MUST import User to find them
import { v4 as uuidv4 } from 'uuid';

const seedAppointments = async () => {
    try {
        // 1. Get real users from your database
        const users = await User.findAll();

        // 2. Check if you actually have users
        if (users.length < 2) {
            console.error("❌ Error: You need to run the User Seed first!");
            return;
        }

        // 3. Pick real IDs from your users list
        const patientId = users[0].id; // First user in DB
        const doctorId = users[1].id;  // Second user in DB

        // 4. Clear old data
        await Appointment.destroy({ where: {} });

        // 5. Create appointments using REAL IDs
        await Appointment.bulkCreate([
            {
                id: uuidv4(),
                patientId: patientId, // Now this is a real ID!
                doctorId: doctorId,   // Now this is a real ID!
                appointmentDate: new Date(),
                appointmentTime: "10:30:00",
                status: "pending",
                reason: "Regular checkup",
                doctorNotes: "None yet",
                location: "Room 402",
                startTime: new Date(),
                endTime: new Date(),
                duration: 30,
                approvedBY: doctorId, // Use a real ID here too
                approvedAt: new Date().toISOString(),
                cancelledBy: null, // Set to null instead of random UUID
                cancelledAt: null,
                cancellationReason: null
            }
        ]);

        console.log("✅ Database seeded with Appointments!");
    } catch (error) {
        console.error("❌ Seeding failed:", error);
    }
};

seedAppointments();