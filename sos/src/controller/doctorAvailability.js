import DoctorAvailability from "../database/models/doctorAvailability.js";

// Get all doctor availabilities
export const getAllAvailabilities = async (req, res) => {
    try {
        const availabilities = await DoctorAvailability.findAll();
        res.status(200).json(availabilities);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get availability by ID
export const getAvailability = async (req, res) => {
    try {
        const availability = await DoctorAvailability.findByPk(req.params.id);
        if (!availability) {
            return res.status(404).json({ message: "Availability not found" });
        }
        res.status(200).json(availability);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Create availability (Doctor only)
export const createAvailability = async (req, res) => {
    try {
        const { specificDate, dayOfWeek, startTime, endTime, breakStartTime, breakEndTime, slotDuration, maxPatients } = req.body;
        
        const availability = await DoctorAvailability.create({
            doctorId: req.user.id,
            specificDate,
            dayOfWeek,
            startTime,
            endTime,
            breakStartTime,
            breakEndTime,
            slotDuration: slotDuration || 30,
            maxPatients: maxPatients || 10,
            isActive: true
        });

        res.status(201).json({ message: "Availability created", availability });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update availability
export const updateAvailability = async (req, res) => {
    try {
        const availability = await DoctorAvailability.findByPk(req.params.id);
        if (!availability) {
            return res.status(404).json({ message: "Availability not found" });
        }

        if (availability.doctorId !== req.user.id && req.user.role !== "Admin") {
            return res.status(403).json({ message: "Access denied" });
        }

        await availability.update(req.body);
        res.status(200).json({ message: "Availability updated", availability });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Delete availability
export const deleteAvailability = async (req, res) => {
    try {
        const availability = await DoctorAvailability.findByPk(req.params.id);
        if (!availability) {
            return res.status(404).json({ message: "Availability not found" });
        }

        if (availability.doctorId !== req.user.id && req.user.role !== "Admin") {
            return res.status(403).json({ message: "Access denied" });
        }

        await availability.destroy();
        res.status(200).json({ message: "Availability deleted" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get doctor's availabilities
export const getMyAvailabilities = async (req, res) => {
    try {
        const availabilities = await DoctorAvailability.findAll({
            where: { doctorId: req.user.id }
        });
        res.status(200).json(availabilities);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get available slots for a specific doctor
export const getDoctorAvailableSlots = async (req, res) => {
    try {
        const { doctorId, date } = req.query;
        const availabilities = await DoctorAvailability.findAll({
            where: { doctorId, specificDate: date, isActive: true }
        });
        res.status(200).json(availabilities);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
