import Appointment from "../database/models/appointment.js";
import User from "../database/models/user.js";
import Notification from "../database/models/notification.js";

// Get all appointments
export const getAllAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.findAll({
            include: [
                { model: User, as: "Patient", attributes: ["id", "FullName", "email"] },
                { model: User, as: "Doctor", attributes: ["id", "FullName", "email"] }
            ]
        });
        res.status(200).json(appointments);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get single appointment
export const getAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findByPk(req.params.id, {
            include: [
                { model: User, as: "Patient", attributes: ["id", "FullName", "email"] },
                { model: User, as: "Doctor", attributes: ["id", "FullName", "email"] }
            ]
        });
        if (!appointment) {
            return res.status(404).json({ message: "Appointment not found" });
        }
        res.status(200).json(appointment);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Create appointment
export const createAppointment = async (req, res) => {
    try {
        const { patientId, doctorId, appointmentDate, appointmentTime, reason, location } = req.body;
        
        const appointment = await Appointment.create({
            patientId,
            doctorId,
            appointmentDate,
            appointmentTime,
            reason,
            location,
            status: "pending"
        });

        // Create notification for doctor
        await Notification.create({
            userId: doctorId,
            title: "New Appointment Request",
            message: `Patient requested appointment on ${appointmentDate}`,
            type: "info"
        });

        res.status(201).json({ message: "Appointment created", appointment });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Update appointment
export const updateAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findByPk(req.params.id);
        if (!appointment) {
            return res.status(404).json({ message: "Appointment not found" });
        }
        await appointment.update(req.body);
        res.status(200).json({ message: "Appointment updated", appointment });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Delete appointment
export const deleteAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findByPk(req.params.id);
        if (!appointment) {
            return res.status(404).json({ message: "Appointment not found" });
        }
        await appointment.destroy();
        res.status(200).json({ message: "Appointment deleted" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get appointments assigned to doctor
export const getDoctorAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.findAll({
            where: { doctorId: req.user.id },
            include: [
                { model: User, as: "Patient", attributes: ["id", "FullName", "email"] }
            ]
        });
        res.status(200).json(appointments);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Doctor cancel appointment
export const cancelAppointment = async (req, res) => {
    try {
        const { cancellationReason } = req.body;
        const appointment = await Appointment.findByPk(req.params.id);
        
        if (!appointment) {
            return res.status(404).json({ message: "Appointment not found" });
        }

        if (appointment.doctorId !== req.user.id) {
            return res.status(403).json({ message: "Only doctor can cancel appointment" });
        }

        await appointment.update({
            status: "cancelled",
            cancelledBy: req.user.id,
            cancelledAt: new Date(),
            cancellationReason
        });

        // Notify patient
        await Notification.create({
            userId: appointment.patientId,
            title: "Appointment Cancelled",
            message: `Your appointment on ${appointment.appointmentDate} has been cancelled. Reason: ${cancellationReason}`,
            type: "warning"
        });

        res.status(200).json({ message: "Appointment cancelled and patient notified", appointment });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Approve appointment
export const approveAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findByPk(req.params.id);
        if (!appointment) {
            return res.status(404).json({ message: "Appointment not found" });
        }

        await appointment.update({
            status: "approved",
            approvedBY: req.user.id,
            approvedAt: new Date()
        });

        // Notify patient
        await Notification.create({
            userId: appointment.patientId,
            title: "Appointment Approved",
            message: `Your appointment on ${appointment.appointmentDate} has been approved`,
            type: "success"
        });

        res.status(200).json({ message: "Appointment approved", appointment });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
