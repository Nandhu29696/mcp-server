const router = require("express").Router();
const ctrl = require("../controllers/appointment.controller");

// Create appointment
router.post("/", ctrl.createAppointment);

// Get all appointments
router.get("/", ctrl.getAppointments);

// Get appointments by patient
router.get("/patient/:patientId", ctrl.getByPatient);

// Get appointments by doctor
router.get("/doctor/:doctorId", ctrl.getByDoctor);

module.exports = router;