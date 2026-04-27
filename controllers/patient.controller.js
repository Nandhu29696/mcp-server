const { Patient } = require("../models");

exports.createPatient = async (req, res) => {
  try {
    const data = await Patient.create(req.body);
    res.json(data);
  } catch (err) {
    res.status(500).json(err);
  }
};

exports.getPatients = async (req, res) => {
  const data = await Patient.findAll();
  res.json(data);
};