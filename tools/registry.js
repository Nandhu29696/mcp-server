// registry.js - defines tools for MCP to interact with the database

const { Patient, Doctor, Appointment } = require("../models");
const dayjs = require("dayjs");
const { Op } = require("sequelize");

module.exports = {
  searchPatient: async ({ name }) => {
    if (!name) return [];

    return await Patient.findAll({
      where: {
        name: {
          [Op.iLike]: `%${name}%`, // 🔥 partial + case-insensitive
        },
      },
    });
  },

  getDoctorAvailability: async ({ specialization }) => {
  const where = { available: true };

  if (specialization) {
    where.specialization = {
      [Op.iLike]: `%${specialization}%`,
    };
  }

  return await Doctor.findAll({ where });
},

  bookAppointment: async ({ patientId, doctorId, date }) => {

    let parsedDate = dayjs(date);

    if (!parsedDate.isValid()) {
      parsedDate = dayjs().add(1, "day");
    }

    return await Appointment.create({
      PatientId: patientId,   // ✅ FIXED
      DoctorId: doctorId,     // ✅ FIXED
      date: parsedDate.toISOString(),
    });
  },
};