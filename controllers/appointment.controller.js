const { Appointment, Patient, Doctor } = require("../models");

// Create appointment
exports.createAppointment = async (req, res) => {
  try {
    const { patientId, doctorId, date } = req.body;

    const data = await Appointment.create({
      PatientId: patientId,
      DoctorId: doctorId,
      date,
    });

    res.json(data);
  } catch (err) {
    res.status(500).json(err);
  }
};
// Get all appointments (with relations)
exports.getAppointments = async (req, res) => {
  try {
    const data = await Appointment.findAll({
      include: [Patient, Doctor],
    });
    res.json(data);
  } catch (err) {
    res.status(500).json(err);
  }
};

// Get appointments by patient
exports.getByPatient = async (req, res) => {
  try {
    const { patientId } = req.params;

    const data = await Appointment.findAll({
      where: { PatientId: patientId },
      include: [Patient, Doctor],
    });

    res.json(data);
  } catch (err) {
    res.status(500).json(err);
  }
};

// Get appointments by doctor
exports.getByDoctor = async (req, res) => {
  try {
    const { doctorId } = req.params;

    const data = await Appointment.findAll({
      where: { DoctorId: doctorId },
      include: [Patient, Doctor],
    });

    res.json(data);
  } catch (err) {
    res.status(500).json(err);
  }
};