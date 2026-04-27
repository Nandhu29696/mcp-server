const getPatientHistory = require('./patient/getPatientHistory');
const searchPatient = require('./patient/searchPatient');
const getDoctorAvailability = require('./doctor/getDoctorAvailability');
const bookAppointment = require('./appointment/bookAppointment');

module.exports = {
  getPatientHistory,
  searchPatient,
  getDoctorAvailability,
  bookAppointment
};