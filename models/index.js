const { sequelize } = require("../config/db");

const Patient = require("./patient.model")(sequelize);
const Doctor = require("./doctor.model")(sequelize);
const Appointment = require("./appointment.model")(sequelize);

// Relationships
Patient.hasMany(Appointment);
Appointment.belongsTo(Patient);

Doctor.hasMany(Appointment);
Appointment.belongsTo(Doctor);

module.exports = {
  sequelize,
  Patient,
  Doctor,
  Appointment,
};